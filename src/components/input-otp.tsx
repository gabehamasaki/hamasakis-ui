import { OTPInput, type SlotProps } from "input-otp";
import type { ComponentProps } from "react";
import { cn } from "./cn";

export type InputOTPProps = Omit<ComponentProps<typeof OTPInput>, "render" | "children" | "maxLength"> & { length?: number };

export function InputOTP({ length = 6, className, ...props }: InputOTPProps) {
  return (
    <OTPInput
      maxLength={length}
      aria-label="Código de verificação"
      containerClassName="flex items-center gap-1.5 has-disabled:opacity-60"
      className={cn("disabled:cursor-default", className)}
      {...props}
      render={({ slots }) => (
        <>
          {slots.map((slot, index) => <OTPSlot key={index} {...slot} />)}
        </>
      )}
    />
  );
}

function OTPSlot({ char, isActive, hasFakeCaret }: SlotProps) {
  return (
    <div
      className={cn(
        "pixel-well m-[3px] grid size-10 place-items-center bg-well font-display text-lg",
        isActive && "border-lamp-shade bg-bar",
      )}
    >
      {char}
      {hasFakeCaret && <span className="h-5 w-0.5 animate-pulse bg-text" />}
    </div>
  );
}
