import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Badge } from "@/components/ui/badge";
import { skillGroups } from "@/data/site";

export function SkillsSection() {
  return (
    <section id="skills" className="relative">
      <div className="section-shell">
        <Reveal className="section-eyebrow">Skills</Reveal>
        <Reveal as="h2" className="heading-lg max-w-3xl">
          A focused stack for agents, APIs, automation, and modern interfaces.
        </Reveal>
        <Stagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <StaggerItem key={group.title} className="glass-panel rounded-lg p-5 transition-shadow duration-300 hover:shadow-black/25">
              <div className="mb-6 flex items-center gap-3">
                <div className="grid size-10 place-items-center rounded-md bg-white/[0.06] text-cyan-300">
                  <group.icon className="size-5" />
                </div>
                <h3 className="text-lg font-semibold leading-7 text-slate-50">{group.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <Badge key={skill}>{skill}</Badge>
                ))}
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
