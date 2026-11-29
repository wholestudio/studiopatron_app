import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/shared/utils";

export type SectionProps = ComponentPropsWithoutRef<"section">;

export function Section({ className, ...props }: SectionProps) {
  return <section className={cn("sp-section", className)} {...props} />;
}
