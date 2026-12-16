import { NavigationMenu as Radix } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "./cn";

export function NavigationMenu({ className, children, ...props }: ComponentProps<typeof Radix.Root>) {
  return (
    <Radix.Root className={cn("relative flex", className)} {...props}>
      {children}
      <Radix.Viewport className="absolute top-full left-0 z-50 mt-1 h-[var(--radix-navigation-menu-viewport-height)] w-[var(--radix-navigation-menu-viewport-width)] max-w-[calc(100vw-2rem)] overflow-hidden pixel-float bg-well text-text" />
    </Radix.Root>
  );
}

export function NavigationMenuList({ className, ...props }: ComponentProps<typeof Radix.List>) {
  return <Radix.List className={cn("flex gap-1", className)} {...props} />;
}

export const NavigationMenuItem = Radix.Item;

const trigger = "cursor-pointer px-3 py-1 font-semibold outline-none hover:bg-bar data-[state=open]:bg-bar";

export function NavigationMenuTrigger({ className, ...props }: ComponentProps<typeof Radix.Trigger>) {
  return <Radix.Trigger className={cn(trigger, className)} {...props} />;
}

export function NavigationMenuContent({ className, ...props }: ComponentProps<typeof Radix.Content>) {
  return <Radix.Content className={cn("w-64 p-3", className)} {...props} />;
}

export function NavigationMenuLink({ className, ...props }: ComponentProps<typeof Radix.Link>) {
  return <Radix.Link className={cn(trigger, "block", className)} {...props} />;
}
