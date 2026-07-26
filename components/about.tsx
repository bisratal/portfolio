"use client";

import { FadeIn } from "@/components/fade-in";

const stats = [
  { value: "4–5", label: "Years Experience" },
  { value: "Full-Stack", label: "+ SaaS Delivery" },
  { value: "Co-Founder", label: "EthioCodes" },
];

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-5xl px-6">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-widest text-neon-cyan">
            About
          </p>
        </FadeIn>

        <FadeIn delay={100}>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Building software that makes a difference
          </h2>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="mt-6 max-w-3xl space-y-4 text-zinc-400">
            <p>
              I&apos;m a Software Engineer passionate about building scalable web
              applications, SaaS platforms, and AI-powered business solutions. I
              specialize in modern full-stack development using Next.js, React,
              Node.js, Express.js, Prisma, PostgreSQL, MySQL, and MongoDB (MERN
              Stack). I enjoy transforming complex business requirements into
              clean, efficient, and user-friendly software with a strong focus on
              performance, maintainability, and real-world impact.
            </p>
            <p>
              Beyond development, I&apos;m interested in software architecture,
              system design, and creating products that help organizations
              automate workflows and improve productivity. I&apos;m continuously
              learning new technologies and best practices to build secure,
              reliable, and scalable applications.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={300}>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="neon-border rounded-xl bg-surface-50 p-6 text-center"
              >
                <div className="text-2xl font-bold text-neon-cyan drop-shadow-[0_0_10px_rgba(0,240,255,0.3)]">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-zinc-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
