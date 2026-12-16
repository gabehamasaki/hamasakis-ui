import { AspectRatio as Radix } from "radix-ui";
import type { ComponentProps } from "react";

export function AspectRatio(props: ComponentProps<typeof Radix.Root>) {
  return <Radix.Root {...props} />;
}
