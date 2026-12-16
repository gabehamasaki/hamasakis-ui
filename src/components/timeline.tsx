import type { ComponentProps, ReactNode } from "react";
import { Badge } from "./badge";
import { cn } from "./cn";

export function Timeline({ className, ...props }: ComponentProps<"ol">) {
  return <ol className={cn("flex flex-col pl-2", className)} {...props} />;
}

export type TimelineItemProps = Omit<ComponentProps<"li">, "title"> & {
  title: ReactNode;
  subtitle?: ReactNode;
  period?: ReactNode;
};

export function TimelineItem({ title, subtitle, period, className, children, ...props }: TimelineItemProps) {
  return (
    <li className={cn("relative pb-10 pl-8 last:pb-0", className)} {...props}>
      <span aria-hidden="true" className="absolute bottom-0 left-0 top-2 w-[3px] -translate-x-1/2 bg-line" />
      <span aria-hidden="true" className="absolute left-0 top-1 size-3.5 -translate-x-1/2 border-[3px] border-line bg-lamp" />
      <div className="flex flex-col gap-2">
        <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
          <div>
            <h3 className="font-display text-xl/tight font-semibold">{title}</h3>
            {subtitle && <div className="text-soft">{subtitle}</div>}
          </div>
          {period && <Badge className="self-start uppercase tracking-wider">{period}</Badge>}
        </div>
        {children && <div className="text-soft">{children}</div>}
      </div>
    </li>
  );
}
