import { cn } from "../components/cn";

type LineKind = "add" | "remove" | "hunk" | "context";

const lineStyle: Record<LineKind, string> = {
  add: "bg-(--code-value)/15 text-(--code-value)",
  remove: "bg-danger/15 text-danger-text",
  hunk: "bg-bar text-soft",
  context: "",
};

function kindOf(line: string): LineKind {
  if (line.startsWith("@@")) return "hunk";
  if (line.startsWith("+")) return "add";
  if (line.startsWith("-")) return "remove";
  return "context";
}

export type DiffViewProps = {
  file: string;
  /** Diff unificado (só os hunks; linhas "---"/"+++" do cabeçalho são ignoradas). */
  diff: string;
  className?: string;
};

/** Mudança de um arquivo em formato unificado, com contagem de linhas. */
export function DiffView({ file, diff, className }: DiffViewProps) {
  const lines = diff.split("\n").filter((line) => !line.startsWith("+++") && !line.startsWith("---"));
  const added = lines.filter((line) => kindOf(line) === "add").length;
  const removed = lines.filter((line) => kindOf(line) === "remove").length;

  return (
    <figure className={cn("pixel-box m-[3px] flex min-w-0 flex-col bg-well", className)}>
      <figcaption className="flex items-center gap-3 border-b-[3px] border-line bg-bar px-3 py-1 text-sm">
        <span className="min-w-0 flex-1 truncate font-mono">{file}</span>
        <span className="font-semibold text-(--code-value)">+{added}</span>
        <span className="font-semibold text-danger-text">-{removed}</span>
      </figcaption>
      <pre tabIndex={0} aria-label={`Diff de ${file}`} className="overflow-x-auto py-1 font-mono text-sm/relaxed">
        {lines.map((line, index) => (
          <div key={index} className={cn("px-3", lineStyle[kindOf(line)])}>
            {line || " "}
          </div>
        ))}
      </pre>
    </figure>
  );
}
