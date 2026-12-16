import { useState } from "react";
import { Button } from "../components/button";
import { cn } from "../components/cn";
import { PixelIcon } from "../pixel-icon";

const COPIED_MS = 1500;

export type CodeBlockProps = { code: string; language?: string; className?: string };

/** Bloco de código com cabeçalho e botão de copiar. Sem syntax highlight: passe o código puro. */
export function CodeBlock({ code, language, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), COPIED_MS);
  }

  return (
    <figure className={cn("pixel-box m-[3px] flex min-w-0 flex-col bg-well text-text", className)}>
      <figcaption className="flex items-center justify-between gap-2 border-b-[3px] border-line bg-bar py-0.5 pl-3 pr-0.5 text-sm">
        <span className="font-mono text-soft">{language ?? "código"}</span>
        <Button size="sm" variant="ghost" onClick={copy} className="flex items-center gap-1.5">
          <PixelIcon name={copied ? "check" : "copy"} />
          {copied ? "Copiado" : "Copiar"}
        </Button>
      </figcaption>
      <pre tabIndex={0} className="overflow-x-auto p-3 font-mono text-sm/relaxed">
        <code>{code}</code>
      </pre>
    </figure>
  );
}
