import { useState } from "react";
import { cn } from "../components/cn";
import { PixelIcon } from "../pixel-icon";

export type FileChange = "added" | "modified" | "deleted";

export type FileNode = { name: string; path: string; change?: FileChange; children?: FileNode[] };

const changeMark: Record<FileChange, { letter: string; color: string; label: string }> = {
  added: { letter: "A", color: "text-(--code-value)", label: "adicionado" },
  modified: { letter: "M", color: "text-(--code-name)", label: "modificado" },
  deleted: { letter: "D", color: "text-danger-text", label: "removido" },
};

export type FileTreeProps = {
  items: FileNode[];
  selected?: string;
  onSelect?: (path: string) => void;
  className?: string;
};

/** Arquivos que o agente leu ou mudou, em árvore, com A/M/D. */
export function FileTree({ items, selected, onSelect, className }: FileTreeProps) {
  return (
    <ul role="tree" aria-label="Arquivos" className={cn("flex flex-col font-mono text-sm", className)}>
      {items.map((node) => (
        <TreeNode key={node.path} node={node} depth={0} selected={selected} onSelect={onSelect} />
      ))}
    </ul>
  );
}

type TreeNodeProps = { node: FileNode; depth: number; selected?: string; onSelect?: (path: string) => void };

function TreeNode({ node, depth, selected, onSelect }: TreeNodeProps) {
  const [open, setOpen] = useState(true);
  const folder = node.children !== undefined;
  const mark = node.change && changeMark[node.change];

  return (
    <li role="treeitem" aria-expanded={folder ? open : undefined} aria-selected={selected === node.path}>
      <button
        type="button"
        onClick={() => (folder ? setOpen(!open) : onSelect?.(node.path))}
        style={{ paddingLeft: `${depth * 1.1 + 0.4}rem` }}
        className={cn(
          "flex w-full cursor-pointer items-center gap-1.5 py-0.5 pr-2 text-left hover:bg-bar [&_svg]:size-4",
          selected === node.path && "bg-lamp text-on-lamp hover:bg-lamp",
        )}
      >
        <PixelIcon name={folder ? "folder" : "file"} />
        <span className={cn("min-w-0 flex-1 truncate", node.change === "deleted" && "line-through")}>{node.name}</span>
        {mark && (
          <span className={cn("font-semibold", selected !== node.path && mark.color)} title={mark.label}>
            {mark.letter}
            <span className="sr-only"> ({mark.label})</span>
          </span>
        )}
      </button>
      {folder && open && (
        <ul role="group">
          {node.children!.map((child) => (
            <TreeNode key={child.path} node={child} depth={depth + 1} selected={selected} onSelect={onSelect} />
          ))}
        </ul>
      )}
    </li>
  );
}
