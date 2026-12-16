import type { ReactNode } from "react";
import { Button } from "../components/button";
import { cn } from "../components/cn";
import { PixelIcon } from "../pixel-icon";

export type ArtifactPanelProps = {
  title: string;
  /** Ex.: "Documento", "Código", "HTML". */
  kind?: string;
  /** Botões extras no cabeçalho: copiar, baixar… */
  actions?: ReactNode;
  onClose?: () => void;
  className?: string;
  children: ReactNode;
};

/** Painel ao lado da conversa com o que a IA gerou (documento, código, preview). */
export function ArtifactPanel({ title, kind, actions, onClose, className, children }: ArtifactPanelProps) {
  return (
    <section aria-label={title} className={cn("pixel-box m-[3px] flex min-h-0 min-w-0 flex-col bg-window", className)}>
      <header className="flex items-center gap-2 border-b-[3px] border-line bg-bar px-3 py-1.5">
        <div className="flex min-w-0 flex-1 items-baseline gap-2">
          <h2 className="truncate font-display font-semibold">{title}</h2>
          {kind && <span className="text-xs text-soft">{kind}</span>}
        </div>
        {actions}
        {onClose && (
          <Button icon variant="ghost" onClick={onClose} aria-label="Fechar painel" title="Fechar painel">
            <PixelIcon name="close" />
          </Button>
        )}
      </header>
      <div className="min-h-0 flex-1 overflow-auto">{children}</div>
    </section>
  );
}
