import { Menubar as Radix } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "./cn";
import { menuItem, menuSeparator, surface } from "./overlay-styles";

export function Menubar({ className, ...props }: ComponentProps<typeof Radix.Root>) {
  return <Radix.Root className={cn("flex border-2 border-line bg-bar p-0.5", className)} {...props} />;
}

export const MenubarMenu = Radix.Menu;

export function MenubarTrigger({ className, ...props }: ComponentProps<typeof Radix.Trigger>) {
  return (
    <Radix.Trigger
      className={cn("cursor-pointer px-3 py-1 font-semibold outline-none data-[highlighted]:bg-lamp data-[highlighted]:text-on-lamp data-[state=open]:bg-lamp data-[state=open]:text-on-lamp", className)}
      {...props}
    />
  );
}

export function MenubarContent({ className, ...props }: ComponentProps<typeof Radix.Content>) {
  return (
    <Radix.Portal>
      <Radix.Content sideOffset={6} className={cn(surface, "min-w-44 p-1", className)} {...props} />
    </Radix.Portal>
  );
}

export function MenubarItem({ className, ...props }: ComponentProps<typeof Radix.Item>) {
  return <Radix.Item className={cn(menuItem, className)} {...props} />;
}

export function MenubarSeparator({ className, ...props }: ComponentProps<typeof Radix.Separator>) {
  return <Radix.Separator className={cn(menuSeparator, className)} {...props} />;
}
