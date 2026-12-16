import { useState } from "react";
import { Button } from "../components/button";
import { cn } from "../components/cn";
import { PixelIcon } from "../pixel-icon";

export type WebPreviewProps = {
  url: string;
  /** Chamado quando o usuário digita outro endereço e aperta Enter. */
  onUrlChange?: (url: string) => void;
  title?: string;
  className?: string;
};

/** Mini navegador para o que a IA gerou ou publicou: barra de endereço, recarregar e abrir em nova aba. */
export function WebPreview({ url, onUrlChange, title = "Pré-visualização", className }: WebPreviewProps) {
  const [draft, setDraft] = useState(url);
  const [reloads, setReloads] = useState(0);

  return (
    <div className={cn("pixel-box m-[3px] flex min-h-80 flex-col bg-window", className)}>
      <form
        className="flex items-center gap-1 border-b-[3px] border-line bg-bar p-1"
        onSubmit={(event) => {
          event.preventDefault();
          onUrlChange?.(draft);
        }}
      >
        <Button icon variant="ghost" onClick={() => setReloads(reloads + 1)} aria-label="Recarregar" title="Recarregar">
          <PixelIcon name="retry" />
        </Button>
        <input
          value={onUrlChange ? draft : url}
          onChange={(event) => setDraft(event.target.value)}
          readOnly={!onUrlChange}
          aria-label="Endereço"
          className="pixel-well m-[3px] min-w-0 flex-1 bg-well px-2 py-0.5 font-mono text-sm outline-none"
        />
        <Button icon variant="ghost" asChild aria-label="Abrir em nova aba" title="Abrir em nova aba">
          <a href={url} target="_blank" rel="noopener noreferrer">
            <PixelIcon name="external-link" />
          </a>
        </Button>
      </form>
      <iframe key={`${url}-${reloads}`} src={url} title={title} sandbox="allow-scripts allow-forms allow-popups" className="min-h-0 w-full flex-1 bg-white" />
    </div>
  );
}
