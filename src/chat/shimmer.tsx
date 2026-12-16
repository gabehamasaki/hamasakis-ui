import type { ReactNode } from "react";
import { cn } from "../components/cn";

/** Texto de "carregando" com um brilho que passa em degraus. Sem animação para quem prefere movimento reduzido. */
export function Shimmer({ active = true, className, children }: { active?: boolean; className?: string; children: ReactNode }) {
  return (
    <span className={cn(active && "animate-pixel-shimmer motion-reduce:animate-none motion-reduce:text-soft", className)}>{children}</span>
  );
}
