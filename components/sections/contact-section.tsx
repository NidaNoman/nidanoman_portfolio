import { Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";

export function ContactSection() {
  return (
    <section id="contact" className="relative pb-10">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <Reveal className="section-eyebrow">Contact</Reveal>
            <Reveal as="h2" className="heading-lg">
              Build an AI-powered product with Nida Noman.
            </Reveal>
            <Reveal delay={0.1} className="mt-5 text-base leading-8 text-slate-300 md:text-[1.0625rem]">
              For AI agents, automation workflows, API integrations, and modern full-stack applications,
              send a clear brief and the best next step.
            </Reveal>
            <Reveal delay={0.18} className="mt-8 space-y-3">
              <Button asChild variant="secondary" className="w-full justify-start sm:w-auto">
                <Link href={`mailto:${siteConfig.email}`}>
                  <Mail /> {siteConfig.email}
                </Link>
              </Button>
              <div className="flex gap-2">
                <Button asChild variant="ghost" size="icon" aria-label="LinkedIn">
                  <Link href={siteConfig.links.linkedin} target="_blank" rel="https://www.linkedin.com/in/nida-noman-bb3a192b5/">
                    <Linkedin />
                  </Link>
                </Button>
                <Button asChild variant="ghost" size="icon" aria-label="GitHub">
                  <Link href={siteConfig.links.github} target="_blank" rel="https://github.com/NidaNoman">
                    <Github />
                  </Link>
                </Button>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
