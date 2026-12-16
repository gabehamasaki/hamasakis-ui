import { Switch as Radix } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "./cn";

export function Switch({ className, ...props }: ComponentProps<typeof Radix.Root>) {
  return (
    <Radix.Root
      className={cn(
        "pixel-well relative m-[3px] h-6 w-11 flex-none cursor-pointer bg-well p-1 data-[disabled]:cursor-default data-[disabled]:opacity-60 data-[state=checked]:bg-lamp",
        className,
      )}
      {...props}
    >
      <Radix.Thumb className="block size-4 border-2 border-line bg-key shadow-[inset_0_-2px_0_rgb(0_0_0/0.25)] data-[state=checked]:translate-x-5" />
    </Radix.Root>
  );
}
