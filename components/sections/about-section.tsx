import { Gauge, Puzzle, Server, WandSparkles } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";

const pillars = [
  {
    title: "Agentic AI",
    description: "Designing AI agents that plan, call tools, integrate APIs, and complete workflows.",
    icon: WandSparkles
  },
  {
    title: "Full Stack Systems",
    description: "Building polished interfaces with reliable API layers and scalable backend patterns.",
    icon: Server
  },
  {
    title: "Problem Solving",
    description: "Turning ambiguous workflows into structured products, automations, and user journeys.",
    icon: Puzzle
  },
  {
    title: "Performance",
    description: "Prioritizing fast load times, responsive UI, accessible components, and strong SEO.",
    icon: Gauge
  }
];

export function AboutSection() {
  return (
    <section id="about" className="relative">
      <div className="section-shell">
        <Reveal className="section-eyebrow">About</Reveal>
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
          <Reveal as="h2" className="heading-lg">
            Engineering intelligent products where AI agents meet premium web experiences.
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-base leading-8 text-slate-300 md:text-[1.0625rem]">
            <p>
              Nida Noman specializes in Agentic AI and full-stack development, combining modern UI
              engineering with API-driven systems that solve practical problems. Her work focuses on AI
              agents, automation workflows, LLM integrations, and responsive applications that feel fast,
              refined, and reliable.
            </p>
            <p>
              She builds with a product mindset: clear user flows, maintainable architecture, strong
              performance, and thoughtful interfaces. From OpenAI-powered assistants to FastAPI services and
              Next.js frontends, every layer is shaped to make intelligent software useful in real workflows.
            </p>
          </Reveal>
        </div>
        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <StaggerItem key={pillar.title} className="glass-panel rounded-lg p-5 transition duration-300">
              <pillar.icon className="mb-5 size-6 text-cyan-300" />
              <h3 className="text-[1.0625rem] font-semibold leading-7 text-slate-50">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{pillar.description}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
