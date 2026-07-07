import { Reveal } from "@/components/motion/reveal";

import { ProjectFilter } from "../project-filter";

export function ProjectsSection() {
  return (
    <section id="projects" className="relative">
      <div className="section-shell">
        <Reveal className="section-eyebrow">Projects</Reveal>
        <Reveal as="h2" className="heading-lg max-w-3xl">
          Applied AI systems, automation tools, and reusable web platforms.
        </Reveal>
        <ProjectFilter />
      </div>
    </section>
  );
}
