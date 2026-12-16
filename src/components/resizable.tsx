import { Group, Panel, Separator } from "react-resizable-panels";
import type { ComponentProps } from "react";
import { cn } from "./cn";

export function ResizablePanelGroup({ className, ...props }: ComponentProps<typeof Group>) {
  return <Group className={cn("border-2 border-line bg-well", className)} {...props} />;
}

export const ResizablePanel = Panel;

export function ResizableHandle({ className, ...props }: ComponentProps<typeof Separator>) {
  return <Separator className={cn("w-1.5 bg-line hover:bg-lamp data-[separator=active]:bg-lamp-shade", className)} {...props} />;
}
