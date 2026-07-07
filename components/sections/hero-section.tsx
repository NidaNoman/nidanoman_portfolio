import { ArrowUpRight, Bot, Cpu, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { metrics, siteConfig } from "@/data/site";

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-28">
      <div className="section-shell flex min-h-[calc(100vh-7rem)] items-center">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <Reveal className="section-eyebrow">
              <Sparkles className="size-3.5" />
              Agentic AI systems for modern products
            </Reveal>
            <Reveal as="h1" delay={0.08} className="heading-xl max-w-4xl">
              {siteConfig.name}
              <span className="block text-gradient">{siteConfig.role}</span>
            </Reveal>
            <Reveal delay={0.16} className="mt-5 max-w-[38rem] text-base leading-8 text-slate-300 md:text-lg">
              I build intelligent AI agents, automation workflows, and modern full-stack applications
              using Next.js, FastAPI, OpenAI APIs, and scalable architectures.
            </Reveal>
            <Reveal delay={0.24} className="mt-8 flex flex-col gap-3.5 sm:flex-row">
              <Button asChild>
                <Link href="#projects">
                  View AI Work <ArrowUpRight />
                </Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href={`mailto:${siteConfig.email}`}>
                  <Mail /> Start a Project
                </Link>
              </Button>
            </Reveal>
            <Reveal delay={0.32} className="mt-8 flex items-center gap-3">
              <Button asChild variant="ghost" size="icon" aria-label="LinkedIn profile">
                <Link href={siteConfig.links.linkedin} target="_blank" rel="">
                  <Linkedin />
                </Link>
              </Button>
              <Button asChild variant="ghost" size="icon" aria-label="GitHub profile">
                <Link href={siteConfig.links.github} target="_blank" rel="">
                  <Github />
                </Link>
              </Button>
            </Reveal>
          </div>
          <Reveal delay={0.18} className="relative">
            <div className="absolute -inset-6 rounded-lg bg-gradient-to-br from-blue-500/20 via-cyan-400/10 to-violet-500/20 blur-3xl" />
            <div className="glass-panel relative overflow-hidden rounded-lg p-5 md:p-6">
              <div className="mb-5 flex items-center justify-between border-b border-white/[0.075] pb-4">
                <div className="flex items-center gap-2">
                  <span className="size-3 rounded-full bg-red-400" />
                  <span className="size-3 rounded-full bg-yellow-300" />
                  <span className="size-3 rounded-full bg-green-400" />
                </div>
                <span className="text-xs text-slate-400">agent-runtime.ts</span>
              </div>
              <div className="space-y-4 font-mono text-sm leading-7 text-slate-300/95">
                <p>
                  <span className="text-cyan-300">agent</span>.goal = &quot;automate complex workflows&quot;;
                </p>
                <p>
                  <span className="text-violet-300">tools</span> = [&quot;OpenAI&quot;, &quot;FastAPI&quot;,
                  &quot;MCP&quot;, &quot;N8N&quot;];
                </p>
                <p>
                  <span className="text-blue-300">architecture</span>.scale(&#123; ui: &quot;Next.js&quot;,
                  api: &quot;Python&quot; &#125;);
                </p>
                <div className="rounded-md border border-cyan-300/20 bg-cyan-300/10 p-4 text-cyan-100">
                  deploy_status: production-ready intelligent experience
                </div>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-3">
                {metrics.map((metric) => (
                  <div key={metric.label} className="rounded-md border border-white/[0.075] bg-white/[0.04] p-3">
                    <div className="text-2xl font-semibold text-slate-50">{metric.value}</div>
                    <div className="mt-1 text-xs leading-5 text-slate-400">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -right-4 -top-5 hidden rounded-lg border border-white/10 bg-slate-950/80 p-3 shadow-glow backdrop-blur-xl md:block">
              <Bot className="size-6 text-cyan-300" />
            </div>
            <div className="absolute -bottom-5 left-8 hidden rounded-lg border border-white/10 bg-slate-950/80 p-3 shadow-glow-violet backdrop-blur-xl md:block">
              <Cpu className="size-6 text-violet-300" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
