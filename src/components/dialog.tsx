import { useEffect, useRef, type ReactNode } from "react";
import { Window } from "./window";

export type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
};

/** Modal sobre <dialog> nativo: foco preso, Esc e fundo escurecido de graça. */
export function Dialog({ open, onClose, title, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      className="m-auto w-[min(32rem,calc(100vw-2rem))] bg-transparent p-0 text-text backdrop:bg-black/50"
    >
      <Window title={title}>{children}</Window>
    </dialog>
  );
}
