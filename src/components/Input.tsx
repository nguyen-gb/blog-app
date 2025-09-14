"use client";

import { InputHTMLAttributes, RefObject } from "react";
import { FieldError } from "react-hook-form";

type InputProps = {
  label: string;
  type?: string;
  placeholder?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  register: any;
  name: string;
  error?: FieldError;
  ref?: RefObject<HTMLInputElement | null>;
} & InputHTMLAttributes<HTMLInputElement>;

export default function Input({
  label,
  type = "text",
  placeholder,
  register,
  name,
  error,
  ...props
}: InputProps) {
  return (
    <div className="w-full">
      <label className="mb-1 block text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        {...register(name)}
        className={`w-full rounded-lg border bg-background p-3 text-foreground placeholder-foreground/50 focus:border-primary focus:outline-none 
          ${error ? "border-red-400" : "border-foreground/20"}
        `}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-400">{error.message}</p>}
    </div>
  );
}
