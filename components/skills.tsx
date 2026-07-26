"use client";

import { skills } from "@/lib/data";
import { FadeIn } from "@/components/fade-in";

function SkillRow({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden py-3 group">
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-surface to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-surface to-transparent z-10 pointer-events-none" />
      <div
        className={`flex gap-4 whitespace-nowrap ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
      >
        {doubled.map((skill, i) => (
          <span
            key={`${skill}-${i}`}
            className="inline-flex items-center gap-2 rounded-full border border-neon-cyan/10 bg-neon-cyan/5 px-5 py-2.5 text-sm font-medium text-neon-cyan/80 transition-all duration-300 hover:border-neon-cyan/30 hover:bg-neon-cyan/10 hover:text-neon-cyan hover:shadow-neon-cyan shrink-0"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan/40" />
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-5xl px-6">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-widest text-neon-cyan">
            Skills
          </p>
        </FadeIn>

        <FadeIn delay={100}>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Technical expertise
          </h2>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="mt-12 space-y-4">
            {skills.map((group, idx) => (
              <div key={group.category}>
                <div className="mb-2 flex items-center gap-2 px-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    {group.category}
                  </span>
                  {group.badge && (
                    <span className="inline-flex items-center rounded-full border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-400 animate-glow-pulse">
                      {group.badge}
                    </span>
                  )}
                  <div className="flex-1 h-px bg-gradient-to-r from-neon-cyan/10 to-transparent" />
                </div>
                <SkillRow items={group.skills} reverse={idx % 2 === 1} />
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
