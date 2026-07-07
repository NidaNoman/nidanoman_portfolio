"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type RevealProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  as?: "div" | "h1" | "h2";
  delay?: number;
};

export function Reveal({ children, className, delay = 0, as, ...props }: RevealProps) {
  const Component = as === "h1" ? motion.h1 : as === "h2" ? motion.h2 : motion.div;

  return (
    <Component
      initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(className)}
      {...props}
    >
      {children}
    </Component>
  );
}
