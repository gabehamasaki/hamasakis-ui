import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";

const control = "w-full min-w-0 rounded-none border-2 border-line bg-well px-2 py-[7px] font-normal text-text";

export function Form({ className, ...props }: ComponentProps<"form">) {
  return <form className={cn("flex flex-col gap-3", className)} {...props} />;
}

export type FieldProps = {
  label: string;
  hint?: string;
  children: ReactNode;
};

export function Field({ label, hint, children }: FieldProps) {
  return (
    <label className="flex flex-col gap-1 font-semibold">
      {label}
      {children}
      {hint && <small className="font-normal text-soft">{hint}</small>}
    </label>
  );
}

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(control, className)} {...props} />;
}

export function Select({ className, ...props }: ComponentProps<"select">) {
  return <select className={cn(control, "pixel-select", className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(control, "resize-y", className)} {...props} />;
}
