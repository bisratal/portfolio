"use client";

import { ExternalLink } from "lucide-react";
import { projects } from "@/lib/data";
import { FadeIn } from "@/components/fade-in";

export function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-5xl px-6">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-widest text-neon-cyan">
            Projects
          </p>
        </FadeIn>

        <FadeIn delay={100}>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Selected work
          </h2>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <div
                key={project.title}
                className="group relative flex flex-col overflow-hidden rounded-xl neon-border bg-surface-50 transition-all duration-500 hover:-translate-y-1 hover:shadow-neon-cyan hover:border-neon-cyan/30"
              >
                {/* Browser frame */}
                <div className="flex items-center gap-2 border-b border-white/5 bg-surface px-4 py-2.5">
                  <div className="flex gap-1.5">
                    <div className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                    <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
                    <div className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
                  </div>
                  <div className="ml-2 flex-1 rounded-md bg-surface-300 px-3 py-1 text-xs text-zinc-500">
                    {project.title.toLowerCase().replace(/[^a-z0-9]/g, "")}.app
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between">
                    <h3 className="text-lg font-semibold text-zinc-100 group-hover:text-neon-cyan transition-colors">
                      {project.title}
                    </h3>
                    {project.href && (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-2 text-zinc-600 transition-all duration-300 hover:text-neon-cyan hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.5)]"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-500">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-neon-cyan/10 bg-neon-cyan/5 px-2.5 py-1 text-xs font-medium text-neon-cyan/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
