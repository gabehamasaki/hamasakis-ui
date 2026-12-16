import { Checkbox as Radix } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "./cn";

export function Checkbox({ className, ...props }: ComponentProps<typeof Radix.Root>) {
  return (
    <Radix.Root
      className={cn(
        "grid size-5 flex-none cursor-pointer place-items-center border-2 border-line bg-well data-[disabled]:cursor-default data-[disabled]:opacity-60 data-[state=checked]:bg-lamp",
        className,
      )}
      {...props}
    >
      <Radix.Indicator>
        <svg viewBox="0 0 8 8" shapeRendering="crispEdges" className="size-3.5 text-on-lamp" aria-hidden="true">
          <path fill="currentColor" d="M1 4h1v1H1zM2 5h1v1H2zM3 4h1v1H3zM4 3h1v1H4zM5 2h1v1H5zM6 1h1v1H6z" />
        </svg>
      </Radix.Indicator>
    </Radix.Root>
  );
}
