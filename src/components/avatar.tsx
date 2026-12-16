import { Avatar as Radix } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "./cn";

const sizes = { sm: "size-6 text-xs", md: "size-9 text-sm", lg: "size-14 text-lg" };

export type AvatarProps = ComponentProps<typeof Radix.Root> & {
  src?: string;
  alt?: string;
  fallback: string;
  size?: keyof typeof sizes;
};

export function Avatar({ src, alt = "", fallback, size = "md", className, ...props }: AvatarProps) {
  return (
    <Radix.Root
      className={cn(
        "pixel-box m-[3px] inline-flex flex-none items-center justify-center overflow-hidden bg-bar font-display font-semibold",
        sizes[size],
        className,
      )}
      {...props}
    >
      <Radix.Image src={src} alt={alt} className="size-full object-cover [image-rendering:pixelated]" />
      <Radix.Fallback>{fallback.slice(0, 2).toUpperCase()}</Radix.Fallback>
    </Radix.Root>
  );
}
