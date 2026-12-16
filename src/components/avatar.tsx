import { Avatar as Radix } from "radix-ui";
import { Children, type ComponentProps, type ReactNode } from "react";
import { cn } from "./cn";

const sizes = { sm: "size-6 text-xs", md: "size-9 text-sm", lg: "size-14 text-lg", xl: "size-20 text-2xl" };

const statuses = {
  online: { label: "Online", color: "bg-(--code-value)" },
  away: { label: "Ausente", color: "bg-lamp" },
  busy: { label: "Ocupado", color: "bg-danger" },
  offline: { label: "Offline", color: "bg-soft" },
};

export type AvatarProps = ComponentProps<typeof Radix.Root> & {
  src?: string;
  alt?: string;
  fallback: string;
  size?: keyof typeof sizes;
  status?: keyof typeof statuses;
};

export function Avatar({ src, alt = "", fallback, size = "md", status, className, ...props }: AvatarProps) {
  return (
    <span className="relative m-[3px] inline-flex flex-none">
      <Radix.Root
        className={cn(
          "pixel-raised inline-flex items-center justify-center overflow-hidden bg-key font-display font-semibold",
          sizes[size],
          className,
        )}
        {...props}
      >
        <Radix.Image src={src} alt={alt} className="size-full object-cover [image-rendering:pixelated]" />
        <Radix.Fallback>{fallback.slice(0, 2).toUpperCase()}</Radix.Fallback>
      </Radix.Root>
      {status && (
        <span
          role="img"
          aria-label={statuses[status].label}
          title={statuses[status].label}
          className={cn("pixel-box absolute -right-1 -bottom-1 size-2.5", statuses[status].color)}
        />
      )}
    </span>
  );
}

export type AvatarGroupProps = {
  children: ReactNode;
  /** Quantos aparecem antes do "+N". */
  max?: number;
  size?: keyof typeof sizes;
  className?: string;
};

export function AvatarGroup({ children, max = 4, size = "md", className }: AvatarGroupProps) {
  const items = Children.toArray(children);
  const hidden = items.length - max;
  return (
    <div className={cn("flex items-center [&>*+*]:-ml-2", className)}>
      {items.slice(0, max)}
      {hidden > 0 && (
        <span
          className={cn(
            "pixel-raised m-[3px] inline-flex flex-none items-center justify-center bg-bar font-display font-semibold",
            sizes[size],
          )}
        >
          +{hidden}
        </span>
      )}
    </div>
  );
}
