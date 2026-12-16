import type { ComponentProps } from "react";
import { cn } from "./cn";

/** Mensagem do usuário: balão amarelo alinhado à direita. */
export function Bubble({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "pixel-box m-[3px] max-w-[min(88%,60ch)] self-end bg-lamp px-3.5 py-[9px] wrap-anywhere whitespace-pre-wrap text-on-lamp",
        className,
      )}
      {...props}
    />
  );
}
