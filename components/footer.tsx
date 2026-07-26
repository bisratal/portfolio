"use client";

import { Github, Linkedin, Mail } from "lucide-react";

const links = [
  { icon: Github, href: "https://github.com/bisratal", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/bisrat", label: "LinkedIn" },
  { icon: Mail, href: "mailto:bisratalebachew85@gmail.com", label: "Email" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5">
      <div className="neon-line mb-0" />
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 py-12 sm:flex-row sm:justify-between">
        <div className="text-sm text-zinc-500">
          &copy; {year} Bisrat Alebachew. Built with Next.js.
        </div>
        <div className="flex gap-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-600 transition-all duration-300 hover:text-neon-cyan hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.5)]"
              aria-label={link.label}
            >
              <link.icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
