import { useLayoutEffect, useRef, type ComponentProps, type KeyboardEvent, type ReactNode, type Ref } from "react";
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
  /** Permite enviar com o campo vazio (ex.: só anexos). */
  allowEmpty?: boolean;
  /** Desativa só o envio (ex.: enquanto uma resposta é enviada), sem bloquear o campo. */
  submitDisabled?: boolean;
  /** Acima do campo, dentro do formulário (ex.: menu de menções @ e /). */
  menu?: ReactNode;
  /** Antes do botão de enviar (ex.: <VoiceInput />). */
  actions?: ReactNode;
  textareaRef?: Ref<HTMLTextAreaElement>;
  /** Props extras do campo: onPaste, onSelect, readOnly, aria-*. `onKeyDown` roda antes do Enter padrão e pode cancelá-lo com preventDefault. */
  textareaProps?: Omit<ComponentProps<"textarea">, "value" | "onChange" | "ref" | "className" | "rows">;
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
  allowEmpty = false,
  submitDisabled = false,
  menu,
  actions,
  textareaRef,
  textareaProps,
  className,
}: ComposerProps) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const canSend = (allowEmpty || value.trim().length > 0) && !busy && !disabled && !submitDisabled;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [value]);

  function setRefs(el: HTMLTextAreaElement | null) {
    ref.current = el;
    if (typeof textareaRef === "function") textareaRef(el);
    else if (textareaRef) textareaRef.current = el;
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    textareaProps?.onKeyDown?.(event);
    if (event.defaultPrevented) return;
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
      className={cn("relative pixel-well m-[3px] flex flex-col gap-2 bg-well p-2 has-[textarea:focus-visible]:outline-3 has-[textarea:focus-visible]:outline-offset-2 has-[textarea:focus-visible]:outline-(--focus)", className)}
    >
      {menu}
      {attachments && <div className="flex flex-wrap gap-1">{attachments}</div>}
      <textarea
        aria-label="Mensagem"
        {...textareaProps}
        ref={setRefs}
        rows={1}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        disabled={disabled}
        className="max-h-52 min-h-[1.5em] resize-none overflow-y-auto bg-transparent px-1 text-text outline-none placeholder:text-soft disabled:opacity-60"
      />
      <div className="flex items-center gap-2">
        {onAttach && (
          <Button icon variant="ghost" onClick={onAttach} disabled={disabled} aria-label="Anexar arquivo" title="Anexar arquivo">
            <PixelIcon name="attach" />
          </Button>
        )}
        <div className="flex min-w-0 flex-1 items-center gap-2 text-sm text-soft">{footer}</div>
        {actions}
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
