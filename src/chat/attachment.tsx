import { Button } from "../components/button";
import { cn } from "../components/cn";
import { PixelIcon } from "../pixel-icon";

export type AttachmentProps = {
  name: string;
  /** Já formatado, ex.: "1,2 MB". */
  size?: string;
  /** URL da miniatura, para imagens. */
  previewUrl?: string;
  onRemove?: () => void;
  className?: string;
};

/** Arquivo anexado à mensagem. */
export function Attachment({ name, size, previewUrl, onRemove, className }: AttachmentProps) {
  return (
    <div className={cn("pixel-raised m-[3px] flex max-w-60 items-center gap-2 bg-key py-1 pb-1.5 pl-1.5 pr-0.5 text-sm", className)}>
      {previewUrl ? (
        <img src={previewUrl} alt="" className="size-8 flex-none object-cover [image-rendering:pixelated]" />
      ) : (
        <span className="grid size-8 flex-none place-items-center bg-bar"><PixelIcon name="note" /></span>
      )}
      <span className="flex min-w-0 flex-col">
        <span className="truncate font-semibold">{name}</span>
        {size && <span className="text-xs text-soft">{size}</span>}
      </span>
      {onRemove && (
        <Button size="sm" variant="ghost" onClick={onRemove} aria-label={`Remover ${name}`} className="ml-auto">
          ×
        </Button>
      )}
    </div>
  );
}
