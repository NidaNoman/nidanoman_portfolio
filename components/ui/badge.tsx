import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-white/[0.085] bg-white/[0.05] px-3.5 py-1 text-xs font-medium leading-5 text-slate-200",
        className
      )}
      {...props}
    />
  );
}
