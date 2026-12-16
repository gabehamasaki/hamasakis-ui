import { Button } from "../components/button";
import { cn } from "../components/cn";
import { PixelIcon } from "../pixel-icon";

/** `label` aparece em negrito antes do texto (ex.: quem pediu); `editable` mostra "Editar" se `onEdit` existir. */
export type QueuedMessage = { id: string; text: string; label?: string; editable?: boolean };

export type QueueProps = {
  items: QueuedMessage[];
  onRemove?: (id: string) => void;
  /** Interrompe a resposta atual e envia esta mensagem já. */
  onSendNow?: (id: string) => void;
  /** Tira a mensagem da fila para editar. */
  onEdit?: (id: string) => void;
  className?: string;
};

/** Mensagens que o usuário mandou enquanto a IA ainda respondia; saem na ordem. */
export function Queue({ items, onRemove, onSendNow, onEdit, className }: QueueProps) {
  if (items.length === 0) return null;
  return (
    <section aria-label="Mensagens na fila" className={cn("pixel-well m-[3px] flex flex-col bg-well", className)}>
      <p className="px-3 pt-2 pb-1 text-xs font-semibold text-soft">Na fila ({items.length})</p>
      <ol>
        {items.map((item, index) => (
          <li key={item.id} className="flex items-center gap-2 px-3 py-1 text-sm">
            <span className="font-display text-xs text-soft">{index + 1}</span>
            <span className="min-w-0 flex-1 truncate" title={item.text}>
              {item.label && <strong>{item.label} </strong>}
              {item.text}
            </span>
            {onSendNow && (
              <Button icon variant="ghost" onClick={() => onSendNow(item.id)} aria-label="Enviar agora" title="Enviar agora">
                <PixelIcon name="send" />
              </Button>
            )}
            {onEdit && item.editable && (
              <Button size="sm" variant="ghost" onClick={() => onEdit(item.id)}>
                Editar
              </Button>
            )}
            {onRemove && (
              <Button icon variant="ghost" onClick={() => onRemove(item.id)} aria-label="Remover da fila" title="Remover da fila">
                <PixelIcon name="close" />
              </Button>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
