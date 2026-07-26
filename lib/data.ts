export interface SkillCategory {
  category: string;
  badge?: string;
  skills: string[];
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  href?: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export const skills: SkillCategory[] = [
  {
    category: "Languages",
    skills: [
      "JavaScript (ES6+)",
      "TypeScript",
      "HTML5",
      "CSS3",
    ],
  },
  {
    category: "Frontend",
    skills: [
      "Next.js",
      "React.js",
      "Tailwind CSS",
      "Shadcn/UI",
      "Responsive Web Design",
      "Framer Motion",
    ],
  },
  {
    category: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "RESTful API Development",
      "JWT Auth & Authorization",
      "API Integration",
    ],
  },
  {
    category: "Databases",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Prisma ORM",
      "Mongoose",
    ],
  },
  {
    category: "Full-Stack Development",
    skills: [
      "MERN Stack",
      "Next.js Full-Stack Apps",
      "CRUD Applications",
      "Dashboard Development",
      "SaaS Application Development",
      "Multi-Tenant Architecture",
    ],
  },
  {
    category: "Software Engineering",
    skills: [
      "Software Architecture",
      "System Design",
      "OOP",
      "Design Patterns",
      "Database Design",
      "Clean Code",
      "SDLC",
      "Agile",
      "Git",
      "Performance Optimization",
      "Debugging",
    ],
  },
  {
    category: "DevOps & Deployment",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Vercel",
      "Linux",
      "CI/CD Fundamentals",
    ],
  },
  {
    category: "Currently Learning",
    badge: "In Progress",
    skills: [
      "AI Integration",
      "Cloud Architecture",
      "Microservices",
      "Kubernetes",
      "Advanced DevOps",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "Gaffat LMS",
    description:
      "Learning Management System built in partnership with Debre Tabor University for managing courses, students, and academic workflows.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "shadcn/ui"],
    href: "https://github.com/bisratal/gaffat-lms",
  },
  {
    title: "Kombolcha City Administration System",
    description:
      "Government administration system built for Kombolcha City, digitizing municipal workflows.",
    tech: ["Next.js", "Node.js", "PostgreSQL", "Prisma"],
    href: "https://github.com/bisratal/kombolcha-admin",
  },
  {
    title: "PerformanceIQ",
    description:
      "Performance & Budget Management System built for Debre Tabor City Administration, tailored to the Ethiopian fiscal year with role-based dashboards for institutional performance and budget tracking.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "shadcn/ui"],
    href: "https://github.com/bisratal/performance-iq",
  },
  {
    title: "Bar & Restaurant Inventory Management System",
    description:
      "Multi-tier inventory platform (Purchase \u2192 Inventory \u2192 Outlay \u2192 POS) with role-based permissions.",
    tech: ["Next.js 14", "Prisma", "MySQL", "shadcn/ui"],
    href: "https://github.com/bisratal/bar-inventory",
  },
  {
    title: "Community & SaaS Platform",
    description:
      "Multi-tenant community platform for creators/organizations in the Ethiopian market, supporting courses, discussions, and paid memberships.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "Stripe"],
    href: "https://github.com/bisratal/community-saas",
  },
  {
    title: "Telehealth Psychiatry Platform",
    description:
      "Booking and consultation platform connecting patients directly with licensed psychiatrists in Ethiopia for online therapy sessions.",
    tech: ["Next.js", "Node.js", "MongoDB", "WebRTC"],
    href: "https://github.com/bisratal/telehealth",
  },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/bisratal" },
  { label: "LinkedIn", href: "https://linkedin.com/in/bisrat" },
  { label: "Email", href: "mailto:bisratalebachew85@gmail.com" },
];
