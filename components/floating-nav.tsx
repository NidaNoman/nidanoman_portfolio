"use client";

import { Moon, Sun } from "lucide-react";
import Link from "next/link";
import { useTheme } from "next-themes";

import { navItems, siteConfig } from "@/data/site";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";

import { Button } from "./ui/button";

export function FloatingNav() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const isDark = mounted ? resolvedTheme !== "light" : true;

  return (
    <header className="fixed left-0 right-0 top-4 z-40 px-4">
      <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full border border-white/[0.085] bg-slate-950/65 px-3 shadow-2xl shadow-black/20 backdrop-blur-2xl">
        <Link href="#home" className="flex items-center gap-2 px-2 text-sm font-semibold text-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">
          <span className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-blue-500 via-cyan-400 to-violet-500 text-xs text-slate-950">
            NN
          </span>
          <span className="hidden sm:inline">{siteConfig.name}</span>
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm font-medium text-slate-300 transition duration-300 hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 active:bg-white/[0.08]"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle dark mode"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className={cn(!mounted && "opacity-0")}
          >
            {mounted ? isDark ? <Moon /> : <Sun /> : null}
          </Button>
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="#contact">Hire Nida</Link>
          </Button>
        </div>
      </nav>
    </header>
  );
}
