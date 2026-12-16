import { AlertDialog as Radix } from "radix-ui";
import type { ReactNode } from "react";
import { Button } from "./button";

export const AlertDialog = Radix.Root;
export const AlertDialogTrigger = Radix.Trigger;

export type AlertDialogContentProps = {
  title: string;
  description: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
};

export function AlertDialogContent({
  title,
  description,
  confirmLabel = "Confirmar",
  cancelLabel = "Cancelar",
  destructive,
  onConfirm,
}: AlertDialogContentProps) {
  return (
    <Radix.Portal>
      <Radix.Overlay className="fixed inset-0 z-40 bg-black/50" />
      <Radix.Content className="pixel-float fixed top-1/2 left-1/2 z-50 flex w-[min(28rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 flex-col gap-3 bg-window p-4 text-text">
        <Radix.Title className="font-display text-xl/tight font-semibold">{title}</Radix.Title>
        <Radix.Description>{description}</Radix.Description>
        <div className="flex justify-end">
          <Radix.Cancel asChild><Button>{cancelLabel}</Button></Radix.Cancel>
          <Radix.Action asChild>
            <Button variant={destructive ? "danger" : "primary"} onClick={onConfirm}>{confirmLabel}</Button>
          </Radix.Action>
        </div>
      </Radix.Content>
    </Radix.Portal>
  );
}
