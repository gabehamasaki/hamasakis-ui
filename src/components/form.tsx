import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";

const control =
  "pixel-well w-full min-w-0 rounded-none border-0 bg-well px-2 py-[7px] font-normal text-text disabled:opacity-60";

export function Form({ className, ...props }: ComponentProps<"form">) {
  return <form className={cn("flex flex-col gap-3", className)} {...props} />;
}

export type FieldProps = {
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
};

export function Field({ label, hint, error, children }: FieldProps) {
  return (
    <label className="flex flex-col gap-1 font-semibold">
      {label}
      {children}
      {hint && !error && <small className="font-normal text-soft">{hint}</small>}
      {error && (
        <small role="alert" className="font-normal text-danger-text">
          {error}
        </small>
      )}
    </label>
  );
}

type InvalidProp = { invalid?: boolean };

export function Input({ invalid, className, ...props }: ComponentProps<"input"> & InvalidProp) {
  return <input aria-invalid={invalid} className={cn(control, invalid && "[--pixel-line:var(--danger)]", className)} {...props} />;
}

export function Textarea({ invalid, className, ...props }: ComponentProps<"textarea"> & InvalidProp) {
  return (
    <textarea aria-invalid={invalid} className={cn(control, "resize-y", invalid && "[--pixel-line:var(--danger)]", className)} {...props} />
  );
}
