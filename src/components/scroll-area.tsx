import type { ComponentProps } from "react";
import { cn } from "./cn";

/** Rolagem nativa; a barra pixel-art vem do tokens/theme.css (igual ao AgentHub). */
export function ScrollArea({ className, ...props }: ComponentProps<"div">) {
  return <div tabIndex={0} className={cn("overflow-auto", className)} {...props} />;
}
