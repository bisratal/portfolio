"use client";

import * as React from "react";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/fade-in";

type Status = "idle" | "loading" | "success" | "error";

export function Contact() {
  const [status, setStatus] = React.useState<Status>("idle");
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) throw new Error("Failed");

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-5xl px-6">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-widest text-neon-cyan">
            Contact
          </p>
        </FadeIn>

        <FadeIn delay={100}>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Let&apos;s work together
          </h2>
        </FadeIn>

        <FadeIn delay={200}>
          <p className="mt-3 max-w-lg text-zinc-400">
            Have a project in mind or just want to connect? Drop me a message.
          </p>
        </FadeIn>

        <FadeIn delay={300}>
          <form onSubmit={handleSubmit} className="mt-10 max-w-lg space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-zinc-300">
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 block w-full rounded-lg border border-white/10 bg-surface-100 px-4 py-2.5 text-sm text-zinc-100 shadow-sm transition-all duration-300 placeholder:text-zinc-600 focus:border-neon-cyan/40 focus:outline-none focus:ring-1 focus:ring-neon-cyan/30 focus:shadow-neon-cyan"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-zinc-300">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 block w-full rounded-lg border border-white/10 bg-surface-100 px-4 py-2.5 text-sm text-zinc-100 shadow-sm transition-all duration-300 placeholder:text-zinc-600 focus:border-neon-cyan/40 focus:outline-none focus:ring-1 focus:ring-neon-cyan/30 focus:shadow-neon-cyan"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-zinc-300">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1.5 block w-full resize-none rounded-lg border border-white/10 bg-surface-100 px-4 py-2.5 text-sm text-zinc-100 shadow-sm transition-all duration-300 placeholder:text-zinc-600 focus:border-neon-cyan/40 focus:outline-none focus:ring-1 focus:ring-neon-cyan/30 focus:shadow-neon-cyan"
                placeholder="Tell me about your project..."
              />
            </div>

            <Button type="submit" size="lg" disabled={status === "loading"}>
              {status === "loading" ? (
                "Sending..."
              ) : (
                <>
                  Send Message
                  <Send className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>

            {status === "success" && (
              <div className="flex items-center gap-2 text-sm text-neon-green">
                <CheckCircle className="h-4 w-4" />
                Message sent! I&apos;ll get back to you soon.
              </div>
            )}

            {status === "error" && (
              <div className="flex items-center gap-2 text-sm text-red-400">
                <AlertCircle className="h-4 w-4" />
                Something went wrong. Please try again.
              </div>
            )}
          </form>
        </FadeIn>
      </div>
    </section>
  );
}
