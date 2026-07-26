"use client";

import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/fade-in";

export function Hero() {
  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,240,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,240,255,0.03)_1px,transparent_1px)] [background-size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" />
        <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-neon-cyan/5 blur-[120px] animate-glow-pulse" />
        <div className="absolute right-1/4 top-1/3 h-[400px] w-[400px] rounded-full bg-neon-purple/5 blur-[100px] animate-glow-pulse" style={{ animationDelay: "1.5s" }} />
        {/* Floating orbs */}
        <div className="absolute left-[15%] top-[20%] h-2 w-2 rounded-full bg-neon-cyan/40 animate-float" />
        <div className="absolute left-[80%] top-[30%] h-1.5 w-1.5 rounded-full bg-neon-purple/40 animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute left-[60%] top-[70%] h-1 w-1 rounded-full bg-neon-cyan/30 animate-float" style={{ animationDelay: "4s" }} />
      </div>

      <div className="mx-auto w-full max-w-5xl px-6 py-24">
        <FadeIn>
          <div className="flex items-center gap-2 text-sm text-zinc-500">
            <MapPin className="h-4 w-4 text-neon-cyan" />
            <span>Ethiopia</span>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            <span className="text-neon-cyan drop-shadow-[0_0_20px_rgba(0,240,255,0.3)]">Bisrat</span>{" "}
            <span className="text-zinc-100">Alebachew</span>
          </h1>
        </FadeIn>

        <FadeIn delay={200}>
          <p className="mt-6 max-w-2xl text-lg text-zinc-400 sm:text-xl">
            Full-Stack Software Engineer building scalable web apps, SaaS
            platforms, and AI-powered business solutions.
          </p>
        </FadeIn>

        <FadeIn delay={300}>
          <p className="mt-3 max-w-2xl text-sm text-zinc-500">
            ~4–5 years of experience &middot; Co-Founder of EthioCodes Software
            Development
          </p>
        </FadeIn>

        <FadeIn delay={400}>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button asChild size="lg">
              <a href="#projects">
                View Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#contact">Get in Touch</a>
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
