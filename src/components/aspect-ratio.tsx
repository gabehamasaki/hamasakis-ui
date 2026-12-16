import type { ComponentProps } from "react";

export function AspectRatio({ ratio = 16 / 9, style, ...props }: ComponentProps<"div"> & { ratio?: number }) {
  return <div style={{ aspectRatio: String(ratio), ...style }} {...props} />;
}
