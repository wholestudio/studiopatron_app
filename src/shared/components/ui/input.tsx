import type { InputHTMLAttributes } from "react";

import { cn } from "@/shared/utils";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, id, ...props }: InputProps) {
  return (
    <input
      id={id}
      className={cn(
        "sp-input",
        className,
      )}
      {...props}
    />
  );
}
