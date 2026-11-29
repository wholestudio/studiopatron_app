import type { HTMLAttributes } from "react";

import { cn } from "@/shared/utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <article
      className={cn("sp-card", className)}
      {...props}
    />
  );
}

export function CardBody({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("sp-card-body", className)} {...props} />;
}
