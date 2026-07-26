"use client";

import { FadeIn } from "@/components/fade-in";

export function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-5xl px-6">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-widest text-neon-cyan">
            Experience
          </p>
        </FadeIn>

        <FadeIn delay={100}>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Ship it end-to-end
          </h2>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="mt-8 max-w-3xl space-y-6">
            <div className="neon-border rounded-xl bg-surface-50 p-6">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-lg font-semibold text-zinc-100">
                  Co-Founder &amp; Software Engineer
                </h3>
                <span className="text-sm text-neon-purple">
                  EthioCodes Software Development
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                I ship full products end-to-end — client discovery, system
                design, build, and deployment — across civic-tech, SaaS, and
                consumer products for the Ethiopian market. From government
                administration platforms to multi-tenant SaaS tools, I focus on
                building reliable software that solves real problems.
              </p>
            </div>

            <div className="neon-border-purple rounded-xl bg-surface-50 p-6">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-lg font-semibold text-zinc-100">
                  BSc in Software Engineering
                </h3>
                <span className="text-sm text-neon-purple">
                  Wollo University
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                Completed a Bachelor of Science in Software Engineering with a
                focus on full-stack development, software architecture, and
                system design.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
