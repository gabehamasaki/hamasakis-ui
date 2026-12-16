import { Collapsible } from "radix-ui";
import { cn } from "../components/cn";
import { PixelIcon } from "../pixel-icon";

export type StackFrame = { fn?: string; file: string; line?: number; column?: number };

const FRAME = /^\s*at\s+(?:(.+?)\s+\()?(.+?)(?::(\d+))?(?::(\d+))?\)?\s*$/;

/** Lê um stack trace do V8 ("at fn (arquivo:linha:coluna)"). Linhas fora do formato são ignoradas. */
export function parseStackTrace(trace: string): { message: string; frames: StackFrame[] } {
  const [message = "", ...rest] = trace.split("\n");
  const frames = rest.flatMap((line) => {
    const match = FRAME.exec(line);
    if (!match) return [];
    const [, fn, file, lineNo, column] = match;
    return [{ fn, file, line: lineNo ? Number(lineNo) : undefined, column: column ? Number(column) : undefined }];
  });
  return { message: message.trim(), frames };
}

export type StackTraceProps = {
  trace: string;
  /** Frames de bibliotecas ficam apagados. */
  isLibrary?: (file: string) => boolean;
  /** Clique num frame, ex.: para abrir o arquivo. */
  onFrameClick?: (frame: StackFrame) => void;
  defaultOpen?: boolean;
  className?: string;
};

/** Erro com a pilha de chamadas recolhível. */
export function StackTrace({
  trace,
  isLibrary = (file) => file.includes("node_modules") || file.startsWith("node:"),
  onFrameClick,
  defaultOpen = true,
  className,
}: StackTraceProps) {
  const { message, frames } = parseStackTrace(trace);
  return (
    <Collapsible.Root defaultOpen={defaultOpen} className={cn("pixel-box m-[3px] flex min-w-0 flex-col bg-well [--pixel-line:var(--danger)]", className)}>
      <Collapsible.Trigger className="flex cursor-pointer items-center gap-2 bg-danger px-3 py-1.5 text-left text-sm font-semibold text-white [&[data-state=open]>svg:last-child]:rotate-180">
        <PixelIcon name="bug" />
        <span className="min-w-0 flex-1 font-mono break-words">{message}</span>
        <PixelIcon name="chevron-down" />
      </Collapsible.Trigger>
      <Collapsible.Content>
        <ol className="flex flex-col py-1 font-mono text-xs">
          {frames.map((frame, index) => (
            <li key={index}>
              <button
                type="button"
                disabled={!onFrameClick}
                onClick={() => onFrameClick?.(frame)}
                className={cn(
                  "flex w-full flex-wrap gap-x-2 px-3 py-0.5 text-left enabled:cursor-pointer enabled:hover:bg-bar",
                  isLibrary(frame.file) && "text-soft",
                )}
              >
                <span className="font-semibold">{frame.fn ?? "<anônima>"}</span>
                <span className="text-soft">
                  {frame.file}
                  {frame.line !== undefined && `:${frame.line}`}
                  {frame.column !== undefined && `:${frame.column}`}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </Collapsible.Content>
    </Collapsible.Root>
  );
}
