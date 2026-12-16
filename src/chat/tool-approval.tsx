import type { ReactNode } from "react";
import { Button } from "../components/button";
import { cn } from "../components/cn";
import { PixelIcon } from "../pixel-icon";

export type ToolApprovalProps = {
  name: string;
  description?: ReactNode;
  onApprove: () => void;
  onDeny: () => void;
  /** Detalhes extras, ex.: o comando que vai rodar num <CodeBlock />. */
  children?: ReactNode;
  className?: string;
};

/** O agente pede permissão antes de usar uma ferramenta. */
export function ToolApproval({ name, description, onApprove, onDeny, children, className }: ToolApprovalProps) {
  return (
    <div role="alertdialog" aria-label={`Permitir ${name}?`} className={cn("pixel-box m-[3px] flex flex-col gap-2.5 bg-window p-3.5 [--pixel-line:var(--lamp-shade)]", className)}>
      <div className="flex items-center gap-2">
        <span className="grid size-7 flex-none place-items-center bg-lamp text-on-lamp"><PixelIcon name="gear" /></span>
        <p className="font-semibold">
          Permitir <code className="font-mono">{name}</code>?
        </p>
      </div>
      {description && <p className="text-sm text-soft">{description}</p>}
      {children}
      <div className="flex justify-end">
        <Button onClick={onDeny}>Negar</Button>
        <Button variant="primary" onClick={onApprove}>Aprovar</Button>
      </div>
    </div>
  );
}
