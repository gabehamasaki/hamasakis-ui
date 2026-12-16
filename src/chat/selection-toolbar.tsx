import { useEffect, useState, type ReactNode, type RefObject } from "react";
import { Button } from "../components/button";
import { PixelIcon } from "../pixel-icon";

type Selected = { text: string; top: number; left: number };

export type SelectionToolbarProps = {
  /** Só reage a seleções dentro deste elemento (ex.: a lista de mensagens). */
  containerRef: RefObject<HTMLElement | null>;
  onQuote: (text: string) => void;
  /** Botões extras além de "Citar". */
  children?: (text: string) => ReactNode;
};

/** Barra flutuante sobre o texto selecionado, para citar o trecho na próxima mensagem. */
export function SelectionToolbar({ containerRef, onQuote, children }: SelectionToolbarProps) {
  const [selected, setSelected] = useState<Selected | null>(null);

  useEffect(() => {
    function update() {
      setSelected(readSelection(containerRef.current));
    }
    document.addEventListener("selectionchange", update);
    return () => document.removeEventListener("selectionchange", update);
  }, [containerRef]);

  if (!selected) return null;
  return (
    <div
      role="toolbar"
      aria-label="Ações do trecho selecionado"
      style={{ top: selected.top, left: selected.left }}
      onMouseDown={(event) => event.preventDefault()}
      className="pixel-float fixed z-50 flex -translate-x-1/2 -translate-y-full items-center gap-1 bg-well p-1"
    >
      <Button
        size="sm"
        className="flex items-center gap-1"
        onClick={() => {
          onQuote(selected.text);
          window.getSelection()?.removeAllRanges();
        }}
      >
        <PixelIcon name="quote" />
        Citar
      </Button>
      {children?.(selected.text)}
    </div>
  );
}

function readSelection(container: HTMLElement | null): Selected | null {
  const selection = window.getSelection();
  if (!container || !selection || selection.isCollapsed || selection.rangeCount === 0) return null;
  const range = selection.getRangeAt(0);
  if (!container.contains(range.commonAncestorContainer)) return null;
  const text = selection.toString().trim();
  if (!text) return null;
  const rect = range.getBoundingClientRect();
  return { text, top: rect.top - 8, left: rect.left + rect.width / 2 };
}
