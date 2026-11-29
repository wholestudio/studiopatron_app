import type { HTMLAttributes } from "react";

import { cn } from "@/shared/utils";

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  as?: "div" | "section" | "header" | "footer" | "nav";
};

export function Container({ as: Component = "div", className, ...props }: ContainerProps) {
  return (
    <Component className={cn("sp-container", className)} {...props} />
  );
}
