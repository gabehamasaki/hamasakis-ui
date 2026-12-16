import { cn } from "../components/cn";

export type TerminalOutputProps = {
  command?: string;
  output: string;
  /** Enquanto roda, mostra o cursor piscando no fim. */
  running?: boolean;
  exitCode?: number;
  className?: string;
};

/** Saída de um comando que o agente rodou. */
export function TerminalOutput({ command, output, running = false, exitCode, className }: TerminalOutputProps) {
  const failed = exitCode !== undefined && exitCode !== 0;
  return (
    <figure className={cn("pixel-box m-[3px] flex min-w-0 flex-col bg-[#10131c] text-[#e6e9f0]", className)}>
      <figcaption className="flex items-center gap-2 border-b-[3px] border-line bg-bar px-3 py-1 text-sm text-text">
        <span className="font-mono">Terminal</span>
        {exitCode !== undefined && (
          <span className={cn("ml-auto text-xs", failed ? "text-danger-text" : "text-soft")}>saiu com {exitCode}</span>
        )}
      </figcaption>
      <pre tabIndex={0} className="max-h-80 overflow-auto p-3 font-mono text-sm/relaxed whitespace-pre-wrap">
        {command && <span className="text-[#ffd25e]">$ {command}{"\n"}</span>}
        {output}
        {running && <span aria-hidden="true" className="animate-pixel-blink motion-reduce:animate-none">▌</span>}
      </pre>
    </figure>
  );
}
