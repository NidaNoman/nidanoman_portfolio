import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { services } from "@/data/site";

export function ServicesSection() {
  return (
    <section id="services" className="relative">
      <div className="section-shell">
        <Reveal className="section-eyebrow">Services</Reveal>
        <Reveal as="h2" className="heading-lg max-w-3xl">
          Specialist development for teams that need intelligent software, not generic pages.
        </Reveal>
        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <StaggerItem key={service.title}>
              <div className="glass-panel h-full rounded-lg p-5 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-300/30 hover:shadow-glow">
                <service.icon className="mb-5 size-6 text-cyan-300" />
                <h3 className="text-[1.0625rem] font-semibold leading-7 text-slate-50">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{service.description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
