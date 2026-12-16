import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";

export function Sidebar({ className, ...props }: ComponentProps<"aside">) {
  return <aside className={cn("flex w-56 flex-none flex-col gap-1 border-r-[3px] border-line bg-window p-2", className)} {...props} />;
}

export function SidebarHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("px-2 py-2 font-display text-lg font-semibold", className)} {...props} />;
}

export function SidebarGroup({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5">
      {label && <p className="px-2 pt-2 text-sm font-semibold text-soft">{label}</p>}
      {children}
    </div>
  );
}

export type SidebarItemProps = ComponentProps<"button"> & { active?: boolean };

export function SidebarItem({ active, className, ...props }: SidebarItemProps) {
  return (
    <button
      type="button"
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex w-full cursor-pointer items-center gap-2 border-2 border-transparent px-2 py-1.5 text-left hover:bg-bar",
        active && "border-line bg-lamp font-bold text-on-lamp hover:bg-lamp",
        className,
      )}
      {...props}
    />
  );
}
