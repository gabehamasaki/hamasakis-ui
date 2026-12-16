import { type ReactNode, useState } from "react";
import { Badge } from "../components/badge";
import { cn } from "../components/cn";

type LineKind = "add" | "remove" | "hunk" | "context";

const lineStyle: Record<LineKind, string> = {
  add: "bg-(--code-value)/15 text-(--code-value)",
  remove: "bg-danger/15 text-danger-text",
  hunk: "bg-bar text-soft",
  context: "",
};

const marks: Record<LineKind, string> = { add: "+", remove: "-", hunk: "", context: " " };

type Line = { kind: LineKind; text: string; oldNo?: number; newNo?: number };
type Row = Line | { kind: "skipped"; lines: Line[] };

export type DiffSide = "old" | "new";
export type DiffLineRef = { side: DiffSide; number: number; text: string };
export type DiffAnnotation = { side: DiffSide; number: number; content: ReactNode };

function kindOf(line: string): LineKind {
  if (line.startsWith("@@")) return "hunk";
  if (line.startsWith("+")) return "add";
  if (line.startsWith("-")) return "remove";
  return "context";
}

function fromUnified(diff: string): Line[] {
  let oldNo = 0;
  let newNo = 0;
  return diff
    .split("\n")
    .filter((line) => !line.startsWith("+++") && !line.startsWith("---"))
    .map((raw): Line => {
      const kind = kindOf(raw);
      if (kind === "hunk") {
        const [, start1, start2] = /^@@ -(\d+)(?:,\d+)? \+(\d+)/.exec(raw) ?? [];
        oldNo = Number(start1 ?? 1);
        newNo = Number(start2 ?? 1);
        return { kind, text: raw };
      }
      const text = kind === "context" ? raw.replace(/^ /, "") : raw.slice(1);
      if (kind === "add") return { kind, text, newNo: newNo++ };
      if (kind === "remove") return { kind, text, oldNo: oldNo++ };
      return { kind, text, oldNo: oldNo++, newNo: newNo++ };
    });
}

/** Diferença linha a linha (LCS). Textos gigantes caem num "tudo mudou" para não travar a tela. */
const MAX_CELLS = 4_000_000;

function fromTexts(oldText: string | null, newText: string): Line[] {
  const before = oldText === null || oldText === "" ? [] : oldText.split("\n");
  const after = newText === "" ? [] : newText.split("\n");
  const lines: Line[] = [];
  if (before.length * after.length > MAX_CELLS) {
    before.forEach((text, index) => lines.push({ kind: "remove", text, oldNo: index + 1 }));
    after.forEach((text, index) => lines.push({ kind: "add", text, newNo: index + 1 }));
    return lines;
  }
  const lcs = Array.from({ length: before.length + 1 }, () => new Uint32Array(after.length + 1));
  for (let i = before.length - 1; i >= 0; i--) {
    for (let j = after.length - 1; j >= 0; j--) {
      lcs[i][j] = before[i] === after[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
    }
  }
  let i = 0;
  let j = 0;
  while (i < before.length || j < after.length) {
    if (i < before.length && j < after.length && before[i] === after[j]) {
      lines.push({ kind: "context", text: before[i], oldNo: i + 1, newNo: j + 1 });
      i++;
      j++;
    } else if (i < before.length && (j === after.length || lcs[i + 1][j] >= lcs[i][j + 1])) {
      lines.push({ kind: "remove", text: before[i], oldNo: i + 1 });
      i++;
    } else {
      lines.push({ kind: "add", text: after[j], newNo: j + 1 });
      j++;
    }
  }
  return lines;
}

/** Esconde corridas longas de linhas iguais, mantendo `context` ao redor de cada mudança. */
function collapse(lines: Line[], context: number, expanded: ReadonlySet<number>): Row[] {
  const rows: Row[] = [];
  let run: Line[] = [];
  const flush = (isEdge: "start" | "end" | "middle") => {
    const keep = isEdge === "start" ? 0 : context;
    const keepAfter = isEdge === "end" ? 0 : context;
    const key = rows.length;
    if (run.length <= keep + keepAfter + 1 || expanded.has(key)) rows.push(...run);
    else {
      rows.push(...run.slice(0, keep), { kind: "skipped", lines: run.slice(keep, run.length - keepAfter) }, ...run.slice(run.length - keepAfter));
    }
    run = [];
  };
  const hasChange = lines.some(({ kind }) => kind === "add" || kind === "remove");
  if (!hasChange) return lines;
  let seenChange = false;
  for (const line of lines) {
    if (line.kind === "context") run.push(line);
    else {
      if (run.length > 0) flush(seenChange ? "middle" : "start");
      seenChange ||= line.kind !== "hunk";
      rows.push(line);
    }
  }
  if (run.length > 0) flush("end");
  return rows;
}

type CommonProps = {
  file: string;
  /** Linhas iguais mantidas ao redor de cada mudança; o resto fica atrás de "mostrar". */
  context?: number;
  /** Mostra os números e deixa clicar numa linha (ex.: para comentar). */
  onSelectLine?: (line: DiffLineRef) => void;
  /** Conteúdo (ex.: um comentário) mostrado logo abaixo de uma linha. */
  annotations?: DiffAnnotation[];
  className?: string;
};

export type DiffViewProps = CommonProps &
  (
    | { /** Diff unificado (só os hunks; linhas "---"/"+++" do cabeçalho são ignoradas). */ diff: string; oldText?: never; newText?: never }
    | { diff?: never; /** `null` quando o arquivo é novo. */ oldText: string | null; newText: string }
  );

/** Mudança de um arquivo, com contagem de linhas. Aceita um diff unificado ou o texto antigo e o novo. */
export function DiffView({ file, diff, oldText, newText, context = 3, onSelectLine, annotations = [], className }: DiffViewProps) {
  const [expanded, setExpanded] = useState<ReadonlySet<number>>(new Set());
  const lines = diff === undefined ? fromTexts(oldText, newText) : fromUnified(diff);
  const rows = diff === undefined ? collapse(lines, context, expanded) : lines;
  const added = lines.filter(({ kind }) => kind === "add").length;
  const removed = lines.filter(({ kind }) => kind === "remove").length;
  const isNew = diff === undefined && oldText === null;
  const noteFor = (line: Line) =>
    annotations.filter(({ side, number }) => (side === "new" ? line.newNo : line.oldNo) === number && (side === "new" ? line.kind !== "remove" : line.kind !== "add"));

  return (
    <figure className={cn("pixel-box m-[3px] flex min-w-0 flex-col bg-well", className)}>
      <figcaption className="flex items-center gap-3 border-b-[3px] border-line bg-bar px-3 py-1 text-sm">
        <span className="min-w-0 flex-1 truncate font-mono">{file}</span>
        {isNew && <Badge variant="lamp">novo</Badge>}
        <span className="font-semibold text-(--code-value)">+{added}</span>
        <span className="font-semibold text-danger-text">-{removed}</span>
      </figcaption>
      <pre tabIndex={0} aria-label={`Diff de ${file}`} className="overflow-x-auto py-1 font-mono text-sm/relaxed">
        {rows.map((row, index) => {
          if (row.kind === "skipped") {
            const count = row.lines.length;
            return (
              <button
                key={index}
                type="button"
                className="block w-full cursor-pointer px-3 text-left text-soft hover:bg-bar"
                onClick={() => setExpanded(new Set(expanded).add(index))}
              >
                ··· {count === 1 ? "1 linha igual" : `${count} linhas iguais`} (mostrar)
              </button>
            );
          }
          const side: DiffSide = row.kind === "remove" ? "old" : "new";
          const number = side === "old" ? row.oldNo : row.newNo;
          const notes = noteFor(row);
          return (
            <div key={index}>
              <div className={cn("flex px-3", lineStyle[row.kind])}>
                {onSelectLine && row.kind !== "hunk" && number !== undefined && (
                  <button
                    type="button"
                    aria-label={`Comentar a linha ${number}`}
                    className="w-10 flex-none cursor-pointer pr-2 text-right text-soft hover:text-text"
                    onClick={() => onSelectLine({ side, number, text: row.text })}
                  >
                    {number}
                  </button>
                )}
                <span className="min-w-0 flex-1 whitespace-pre">
                  {row.kind === "hunk" ? row.text : `${marks[row.kind]} ${row.text}`}
                  {row.text === "" && row.kind === "context" && " "}
                </span>
              </div>
              {notes.map(({ content }, noteIndex) => (
                <div key={noteIndex} className="border-y-[3px] border-line bg-bar px-3 py-2 font-sans text-sm text-text">{content}</div>
              ))}
            </div>
          );
        })}
      </pre>
    </figure>
  );
}
