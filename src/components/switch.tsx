import { Switch as Radix } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "./cn";

export function Switch({ className, ...props }: ComponentProps<typeof Radix.Root>) {
  return (
    <Radix.Root
      className={cn(
        "relative h-6 w-11 flex-none cursor-pointer border-2 border-line bg-well data-[disabled]:cursor-default data-[disabled]:opacity-60 data-[state=checked]:bg-lamp",
        className,
      )}
      {...props}
    >
      <Radix.Thumb className="block size-4 border-2 border-line bg-key data-[state=checked]:translate-x-5" />
    </Radix.Root>
  );
}
