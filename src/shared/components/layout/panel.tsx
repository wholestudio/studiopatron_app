import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/shared/utils";

export type PanelProps = ComponentPropsWithoutRef<"div">;

export function Panel({ className, ...props }: PanelProps) {
  return <div className={cn("sp-panel", className)} {...props} />;
}
