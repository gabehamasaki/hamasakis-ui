import type { ReactNode } from "react";
import { Button } from "../components/button";
import { cn } from "../components/cn";
import { PixelIcon } from "../pixel-icon";

export type ToolApprovalOption = { id: string; label: string; variant?: "default" | "primary" };

export type ToolApprovalProps = {
  name: string;
  description?: ReactNode;
  /** Sem `options`: botões "Negar" e "Aprovar". */
  onApprove?: () => void;
  onDeny?: () => void;
  /** Respostas próprias, ex.: "Permitir uma vez", "Permitir sempre", "Negar", "Negar sempre". Usa `onChoose`. */
  options?: ToolApprovalOption[];
  onChoose?: (id: string) => void;
  /** Quantos outros pedidos esperam atrás deste. */
  waiting?: number;
  /** A resposta está sendo enviada: os botões ficam desabilitados. */
  pending?: boolean;
  /** Falha ao enviar a resposta. */
  error?: ReactNode;
  /** Detalhes extras, ex.: o comando que vai rodar num <CodeBlock /> ou um <DiffView />. */
  children?: ReactNode;
  className?: string;
};

function waitingLabel(count: number) {
  return count === 1 ? "Mais 1 pedido na espera" : `Mais ${count} pedidos na espera`;
}

/** O agente pede permissão antes de usar uma ferramenta. */
export function ToolApproval({
  name,
  description,
  onApprove,
  onDeny,
  options,
  onChoose,
  waiting = 0,
  pending,
  error,
  children,
  className,
}: ToolApprovalProps) {
  return (
    <div role="alertdialog" aria-label={`Permitir ${name}?`} className={cn("pixel-box m-[3px] flex flex-col gap-2.5 bg-window p-3.5 [--pixel-line:var(--lamp-shade)]", className)}>
      <div className="flex items-center gap-2">
        <span className="grid size-7 flex-none place-items-center bg-lamp text-on-lamp"><PixelIcon name="gear" /></span>
        <div className="min-w-0">
          <p className="font-semibold">
            Permitir <code className="font-mono">{name}</code>?
          </p>
          {waiting > 0 && <small className="text-soft">{waitingLabel(waiting)}</small>}
        </div>
      </div>
      {description && <p className="text-sm text-soft">{description}</p>}
      {children}
      {error && <p role="alert" className="text-sm text-danger-text">{error}</p>}
      <div className="flex flex-wrap justify-end">
        {options ? (
          options.map(({ id, label, variant }) => (
            <Button key={id} variant={variant} disabled={pending} onClick={() => onChoose?.(id)}>{label}</Button>
          ))
        ) : (
          <>
            <Button disabled={pending} onClick={onDeny}>Negar</Button>
            <Button variant="primary" disabled={pending} onClick={onApprove}>Aprovar</Button>
          </>
        )}
      </div>
    </div>
  );
}
