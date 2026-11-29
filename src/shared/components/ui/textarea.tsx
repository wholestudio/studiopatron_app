import type { TextareaHTMLAttributes } from "react";

import { cn } from "@/shared/utils";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export function Textarea({ className, id, ...props }: TextareaProps) {
  return (
    <textarea
      id={id}
      className={cn(
        "sp-textarea",
        className,
      )}
      {...props}
    />
  );
}
