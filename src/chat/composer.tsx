import { useLayoutEffect, useRef, type KeyboardEvent, type ReactNode } from "react";
import { Button } from "../components/button";
import { cn } from "../components/cn";
import { PixelIcon } from "../pixel-icon";

export type ComposerProps = {
  value: string;
  onValueChange: (value: string) => void;
  onSubmit: () => void;
  /** Com busy, o botão de enviar vira "Parar". */
  onStop?: () => void;
  busy?: boolean;
  onAttach?: () => void;
  placeholder?: string;
  disabled?: boolean;
  /** Anexos acima do campo, ex.: <Attachment /> em lista. */
  attachments?: ReactNode;
  /** Linha de baixo, à esquerda dos botões: modelo, <ContextMeter />... */
  footer?: ReactNode;
  className?: string;
};

/** Campo de mensagem: cresce com o texto, Enter envia e Shift+Enter quebra a linha. */
export function Composer({
  value,
  onValueChange,
  onSubmit,
  onStop,
  busy = false,
  onAttach,
  placeholder = "Mensagem…",
  disabled = false,
  attachments,
  footer,
  className,
}: ComposerProps) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const canSend = value.trim().length > 0 && !busy && !disabled;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [value]);

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    if (canSend) onSubmit();
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (canSend) onSubmit();
      }}
      className={cn("pixel-well m-[3px] flex flex-col gap-2 bg-well p-2 has-[textarea:focus-visible]:outline-3 has-[textarea:focus-visible]:outline-offset-2 has-[textarea:focus-visible]:outline-(--focus)", className)}
    >
      {attachments && <div className="flex flex-wrap gap-1">{attachments}</div>}
      <textarea
        ref={ref}
        rows={1}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        disabled={disabled}
        aria-label="Mensagem"
        className="max-h-52 min-h-[1.5em] resize-none overflow-y-auto bg-transparent px-1 text-text outline-none placeholder:text-soft disabled:opacity-60"
      />
      <div className="flex items-center gap-2">
        {onAttach && (
          <Button icon variant="ghost" onClick={onAttach} disabled={disabled} aria-label="Anexar arquivo" title="Anexar arquivo">
            <PixelIcon name="attach" />
          </Button>
        )}
        <div className="flex min-w-0 flex-1 items-center gap-2 text-sm text-soft">{footer}</div>
        {busy && onStop ? (
          <Button icon variant="danger" onClick={onStop} aria-label="Parar" title="Parar">
            <PixelIcon name="stop" />
          </Button>
        ) : (
          <Button icon variant="primary" type="submit" disabled={!canSend} aria-label="Enviar" title="Enviar">
            <PixelIcon name="send" />
          </Button>
        )}
      </div>
    </form>
  );
}
