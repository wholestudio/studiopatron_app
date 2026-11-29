import type { LabelHTMLAttributes } from "react";

import { cn } from "@/shared/utils";

type LabelProps = LabelHTMLAttributes<HTMLLabelElement>;

export function Label({ className, ...props }: LabelProps) {
  return <label className={cn("sp-label", className)} {...props} />;
}
