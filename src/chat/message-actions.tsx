import { useState, type ReactNode } from "react";
import { Button } from "../components/button";
import { cn } from "../components/cn";
import { PixelIcon } from "../pixel-icon";

export type Feedback = "up" | "down" | null;

const COPIED_MS = 1500;

export type MessageActionsProps = {
  /** Texto copiado pelo botão "Copiar". */
  copyText?: string;
  onRetry?: () => void;
  onEdit?: () => void;
  feedback?: Feedback;
  onFeedback?: (next: Feedback) => void;
  /** Extra no fim da barra, ex.: <BranchPicker />. */
  children?: ReactNode;
  className?: string;
};

export function MessageActions({ copyText, onRetry, onEdit, feedback = null, onFeedback, children, className }: MessageActionsProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    if (copyText === undefined) return;
    await navigator.clipboard.writeText(copyText);
    setCopied(true);
    setTimeout(() => setCopied(false), COPIED_MS);
  }

  const toggle = (value: Exclude<Feedback, null>) => onFeedback?.(feedback === value ? null : value);

  return (
    <div className={cn("flex items-center gap-0.5 text-soft", className)}>
      {copyText !== undefined && (
        <Button icon variant="ghost" onClick={copy} aria-label={copied ? "Copiado" : "Copiar"} title={copied ? "Copiado" : "Copiar"}>
          <PixelIcon name={copied ? "check" : "copy"} />
        </Button>
      )}
      {onRetry && (
        <Button icon variant="ghost" onClick={onRetry} aria-label="Gerar de novo" title="Gerar de novo">
          <PixelIcon name="retry" />
        </Button>
      )}
      {onEdit && (
        <Button icon variant="ghost" onClick={onEdit} aria-label="Editar" title="Editar">
          <PixelIcon name="pencil" />
        </Button>
      )}
      {onFeedback && (
        <>
          <Button icon variant={feedback === "up" ? "primary" : "ghost"} onClick={() => toggle("up")} aria-label="Boa resposta" aria-pressed={feedback === "up"}>
            <PixelIcon name="thumb-up" />
          </Button>
          <Button icon variant={feedback === "down" ? "primary" : "ghost"} onClick={() => toggle("down")} aria-label="Resposta ruim" aria-pressed={feedback === "down"}>
            <PixelIcon name="thumb-down" />
          </Button>
        </>
      )}
      {children}
    </div>
  );
}
