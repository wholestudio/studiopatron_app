import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/shared/utils";

export type PageContainerProps = ComponentPropsWithoutRef<"div">;

/** Page grid. The simple max-width box used by the shell stays `ui/container`. */
export function Container({ className, ...props }: PageContainerProps) {
  return <div className={cn("sp-page-container", className)} {...props} />;
}
