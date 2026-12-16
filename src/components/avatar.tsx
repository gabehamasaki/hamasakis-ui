import { useState, type ComponentProps } from "react";
import { cn } from "./cn";

const sizes = { sm: "size-6 text-xs", md: "size-9 text-sm", lg: "size-14 text-lg" };

export type AvatarProps = ComponentProps<"span"> & {
  src?: string;
  alt?: string;
  fallback: string;
  size?: keyof typeof sizes;
};

export function Avatar({ src, alt = "", fallback, size = "md", className, ...props }: AvatarProps) {
  const [broken, setBroken] = useState(false);
  const showImage = src && !broken;
  return (
    <span
      className={cn(
        "pixel-box m-[3px] inline-flex flex-none items-center justify-center overflow-hidden bg-bar font-display font-semibold",
        sizes[size],
        className,
      )}
      {...props}
    >
      {showImage ? (
        <img src={src} alt={alt} onError={() => setBroken(true)} className="size-full object-cover [image-rendering:pixelated]" />
      ) : (
        fallback.slice(0, 2).toUpperCase()
      )}
    </span>
  );
}
