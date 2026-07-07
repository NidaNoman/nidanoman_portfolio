"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projectCategories, projects } from "@/data/site";
import { cn } from "@/lib/utils";

type Category = (typeof projectCategories)[number];

export function ProjectFilter() {
  const [active, setActive] = useState<Category>("All");

  const filteredProjects = useMemo(
    () => projects.filter((project) => active === "All" || project.category === active),
    [active]
  );

  return (
    <div className="mt-10">
      <div className="mb-8 flex flex-wrap gap-2">
        {projectCategories.map((category) => (
          <Button
            key={category}
            type="button"
            variant={active === category ? "default" : "secondary"}
            size="sm"
            onClick={() => setActive(category)}
            aria-pressed={active === category}
          >
            {category}
          </Button>
        ))}
      </div>

      <motion.div layout className="grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.article
              layout
              key={project.title}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -18, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5 }}
              className="glass-panel group overflow-hidden rounded-lg transition-shadow duration-300 hover:shadow-black/25"
            >
              <div className="relative aspect-[16/9] overflow-hidden border-b border-white/[0.075] bg-slate-950">
                <Image
                  src={project.image}
                  alt={`${project.title} project preview`}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.035]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/62 to-transparent" />

                <div className="absolute left-4 top-4 rounded-md border border-white/[0.085] bg-slate-950/70 p-2 text-cyan-300 backdrop-blur-xl">
                  <project.icon className="size-5" />
                </div>
              </div>

              <div className="p-5 md:p-6">
                <div className="mb-3 flex items-center justify-between gap-4">
                  <h3 className="text-lg font-semibold leading-7 text-slate-50">
                    {project.title}
                  </h3>

                  <span
                    className={cn(
                      "rounded-full border px-2.5 py-1 text-xs font-medium leading-none",
                      project.category === "AI" &&
                        "border-blue-300/30 text-blue-200",
                      project.category === "Web" &&
                        "border-cyan-300/30 text-cyan-200",
                      project.category === "Automation" &&
                        "border-violet-300/30 text-violet-200"
                    )}
                  >
                    {project.category}
                  </span>
                </div>

                <p className="text-sm leading-6 text-slate-400">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {project.tech.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>

                {project.liveUrl && (
                  <div className="mt-6">
                    <Button asChild>
                      <Link
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo
                      </Link>
                    </Button>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}