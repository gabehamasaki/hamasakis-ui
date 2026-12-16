import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";

export function Form({ className, ...props }: ComponentProps<"form">) {
  return <form className={cn("form", className)} {...props} />;
}

export type FieldProps = {
  label: string;
  hint?: string;
  children: ReactNode;
};

export function Field({ label, hint, children }: FieldProps) {
  return (
    <label className="field">
      {label}
      {children}
      {hint && <small>{hint}</small>}
    </label>
  );
}

export function Input(props: ComponentProps<"input">) {
  return <input {...props} />;
}

export function Select(props: ComponentProps<"select">) {
  return <select {...props} />;
}

export function Textarea(props: ComponentProps<"textarea">) {
  return <textarea {...props} />;
}
