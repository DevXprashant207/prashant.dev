import {
  Award,
  Code2,
  Database,
  ExternalLink,
  Globe2,
  Layers3,
  Mail,
  Rocket,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
  Zap
} from "lucide-react";

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" }
] as const;

export const aboutHighlights = [
  {
    title: "Product-minded engineering",
    description:
      "I translate ambiguous product goals into shippable interfaces, APIs, and measurable user outcomes.",
    icon: Rocket
  },
  {
    title: "Full-stack execution",
    description:
      "Comfortable across React, Next.js, Node.js, databases, authentication, deployment, and performance tuning.",
    icon: Layers3
  },
  {
    title: "Quality as a feature",
    description:
      "I care about accessibility, maintainable architecture, code reviews, and fast production feedback loops.",
    icon: ShieldCheck
  }
] as const;

export const skills = [
  {
    group: "Frontend",
    icon: Code2,
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"]
  },
  {
    group: "Backend",
    icon: Terminal,
    items: ["Node.js", "Express", "REST APIs", "Auth", "Server Actions"]
  },
  {
    group: "Data",
    icon: Database,
    items: ["PostgreSQL", "MongoDB", "Prisma", "Redis", "Schema Design"]
  },
  {
    group: "Systems",
    icon: Workflow,
    items: ["Git", "CI/CD", "Docker", "Vercel", "Observability"]
  }
] as const;

export const techStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Three.js",
  "Node.js",
  "PostgreSQL",
  "MongoDB",
  "Tailwind",
  "Framer Motion",
  "Vercel"
] as const;

export const experiences = [
  {
    role: "Full Stack Developer",
    company: "Independent Projects",
    period: "2024 - Present",
    description:
      "Building production-style web applications with authentication, dashboards, payment flows, and polished user interfaces.",
    points: [
      "Designed modular Next.js applications with reusable feature folders and typed data contracts.",
      "Built responsive interfaces with animation, accessibility, and conversion-focused UI patterns.",
      "Implemented API flows, database models, and secure form handling foundations."
    ]
  },
  {
    role: "MERN Developer",
    company: "100xDevs Learning Track",
    period: "2023 - 2024",
    description:
      "Strengthened full-stack fundamentals through hands-on systems, assignments, and end-to-end product builds.",
    points: [
      "Practiced React, Node.js, Express, MongoDB, PostgreSQL, and TypeScript across real app surfaces.",
      "Focused on clean component boundaries, state management, validation, and deployment readiness.",
      "Built a habit of debugging with logs, type errors, browser tooling, and production constraints."
    ]
  }
] as const;

export const projects = [
  {
    title: "PayTM Wallet App",
    category: "Fintech",
    description:
      "A full-stack wallet experience with user onboarding, balance views, peer transfers, and transaction-focused UX.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    icon: Zap,
    links: [
      { label: "Code", href: "#", icon: Code2 },
      { label: "Case Study", href: "#", icon: ExternalLink }
    ]
  },
  {
    title: "3D Developer Portfolio",
    category: "Personal Brand",
    description:
      "A premium portfolio with a 3D hero, animated sections, SEO metadata, and recruiter-focused content hierarchy.",
    stack: ["Next.js", "Three.js", "Framer Motion", "Tailwind"],
    icon: Globe2,
    links: [
      { label: "Live", href: "#", icon: ExternalLink },
      { label: "Code", href: "#", icon: Code2 }
    ]
  },
  {
    title: "SaaS Dashboard System",
    category: "Product UI",
    description:
      "A dense operational dashboard concept with analytics cards, filters, forms, and reusable UI primitives.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    icon: Sparkles,
    links: [
      { label: "Preview", href: "#", icon: ExternalLink },
      { label: "Code", href: "#", icon: Code2 }
    ]
  }
] as const;

export const achievements = [
  {
    value: "95+",
    label: "Lighthouse target",
    description: "Performance, accessibility, SEO, and best-practice targets baked into the build.",
    icon: Award
  },
  {
    value: "10+",
    label: "Core technologies",
    description: "Modern full-stack tooling across UI, server, database, animation, and deployment.",
    icon: Code2
  },
  {
    value: "3D",
    label: "Interactive experience",
    description: "React Three Fiber powered visual layer with reduced-motion support.",
    icon: Globe2
  }
] as const;

export const testimonials = [
  {
    quote:
      "Prashant brings strong ownership to product surfaces and keeps the implementation practical, polished, and easy to extend.",
    name: "Product Collaborator",
    role: "Startup Builder"
  },
  {
    quote:
      "He communicates clearly, learns quickly, and has the discipline to turn rough requirements into usable software.",
    name: "Engineering Mentor",
    role: "Full-stack Coach"
  }
] as const;

export const contactChannels = [
  {
    label: "Email",
    value: "hello@prashantthakur.dev",
    href: "mailto:hello@prashantthakur.dev",
    icon: Mail
  },
  {
    label: "GitHub",
    value: "github.com/prashantthakur",
    href: "https://github.com/prashantthakur",
    icon: Code2
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/prashantthakur",
    href: "https://linkedin.com/in/prashantthakur",
    icon: ExternalLink
  }
] as const;
