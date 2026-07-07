import type { InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Input({ className, type, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-12 w-full rounded-md border border-white/[0.085] bg-white/[0.04] px-3.5 py-2 text-sm leading-6 text-slate-50 ring-offset-background transition-colors duration-300 file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500/85 focus-visible:border-cyan-300/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:ring-offset-1 focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}
