import { Button } from "../components/button";
import { cn } from "../components/cn";
import { SidebarItem } from "../components/sidebar";
import { PixelIcon } from "../pixel-icon";

export type Conversation = { id: string; title: string; subtitle?: string };

export type ConversationListProps = {
  items: Conversation[];
  activeId?: string;
  onSelect: (id: string) => void;
  onNew?: () => void;
  className?: string;
};

export function ConversationList({ items, activeId, onSelect, onNew, className }: ConversationListProps) {
  return (
    <nav aria-label="Conversas" className={cn("flex min-h-0 flex-col gap-2", className)}>
      {onNew && (
        <Button variant="primary" onClick={onNew} className="flex items-center justify-center gap-1.5">
          <PixelIcon name="plus" />
          Novo chat
        </Button>
      )}
      {items.length === 0 && <p className="px-2 py-4 text-center text-sm text-soft">Nenhuma conversa ainda.</p>}
      <ul className="flex min-h-0 flex-col gap-1 overflow-y-auto p-[3px]">
        {items.map((item) => (
          <li key={item.id}>
            <SidebarItem active={item.id === activeId} onClick={() => onSelect(item.id)} className="flex-col items-start gap-0">
              <span className="w-full truncate">{item.title}</span>
              {item.subtitle && <span className="w-full truncate text-xs font-normal opacity-80">{item.subtitle}</span>}
            </SidebarItem>
          </li>
        ))}
      </ul>
    </nav>
  );
}
