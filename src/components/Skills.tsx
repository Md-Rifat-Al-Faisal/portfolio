"use client";

import { motion } from "framer-motion";
import {
  Layers,
  Code2,
  Cpu,
  Terminal,
  Sparkles,
} from "lucide-react";

/* Precise SVG Logos for Tech Stacks */
const TechLogos: Record<string, React.FC<{ className?: string }>> = {
  "React.js": ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <ellipse cx="12" cy="12" rx="10" ry="4.5" />
      <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="1.8" fill="currentColor" />
    </svg>
  ),
  "Next.js": ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.82 17.625l-6.22-8.08V17H9.8V7.5h1.8l6.22 8.08V7.5h1.8v10.125h-1.8z" />
    </svg>
  ),
  TypeScript: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 3h18v18H3V3zm8.5 7.5h-5V12h1.6v6h1.8v-6h1.6v-1.5zm6.5 1.8c-.4-.3-.9-.5-1.5-.6l-.7-.2c-.5-.1-.8-.3-.8-.5 0-.3.2-.5.6-.5.4 0 .8.1 1.2.4l.7-1.2c-.6-.4-1.3-.6-2-.6-1.5 0-2.4.8-2.4 2 0 .8.5 1.4 1.4 1.7l.8.2c.6.2.8.4.8.7 0 .3-.3.5-.7.5-.6 0-1.2-.2-1.7-.6l-.7 1.2c.7.5 1.6.8 2.5.8 1.6 0 2.6-.8 2.6-2.1 0-.9-.5-1.5-1.6-1.8z" />
    </svg>
  ),
  JavaScript: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 3h18v18H3V3zm8.2 12.8c-.3.4-.7.6-1.3.6-.8 0-1.2-.4-1.4-1.2l-1.5.8c.4 1.2 1.3 1.9 2.9 1.9 1.7 0 2.8-.9 2.8-2.4V9.8h-1.5v5.7zm6.3-1.6c-.5-.4-1-.6-1.6-.7l-.6-.2c-.4-.1-.7-.3-.7-.5 0-.3.2-.5.6-.5.4 0 .9.2 1.2.4l.6-1.2c-.6-.4-1.2-.6-1.9-.6-1.4 0-2.2.8-2.2 1.9 0 .8.5 1.3 1.3 1.6l.7.2c.5.2.7.3.7.6 0 .3-.3.5-.8.5-.6 0-1.2-.3-1.6-.7l-.6 1.2c.6.5 1.4.8 2.2.8 1.6 0 2.5-.8 2.5-2 0-.8-.4-1.4-1.4-1.7z" />
    </svg>
  ),
  "Tailwind CSS": ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
    </svg>
  ),
  HTML: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M4.14 2.5l1.43 16.03L12 21.5l6.43-2.97 1.43-16.03H4.14zM16.9 7.4l-.18 2.05H9.42l.18 2.05h6.94l-.54 6.1L12 18.7l-3.99-1.1-.27-3.05h1.96l.13 1.5 2.17.6 2.17-.6.22-2.5H7.13L6.5 5.35h10.66l-.26 2.05z" />
    </svg>
  ),
  "CSS Flexbox": ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <rect x="6" y="6" width="3.5" height="12" rx="1" fill="currentColor" />
      <rect x="11.5" y="6" width="6.5" height="12" rx="1" fill="currentColor" opacity="0.6" />
    </svg>
  ),
  "Data Structures": ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="5" r="3" />
      <circle cx="6" cy="19" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="M12 8v4m-3 2l-2 2m8-2l2 2" />
    </svg>
  ),
  Python: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.91 2c-3.1 0-2.91 1.34-2.91 1.34l.01 1.39h2.95v.42H6.04S4 4.91 4 8.01s1.78 3 1.78 3h1.06V9.45s-.06-1.8 1.77-1.8h3.04s1.71-.03 1.71-1.71V4.28S13.78 2 11.91 2zm-1.63 1.01a.75.75 0 110 1.5.75.75 0 010-1.5zm1.81 18.99c3.1 0 2.91-1.34 2.91-1.34l-.01-1.39H12.04v-.42h5.92s2.04.24 2.04-2.86-1.78-3-1.78-3h-1.06v1.56s.06 1.8-1.77 1.8h-3.04s-1.71.03-1.71 1.71v1.66s-.42 2.28 1.45 2.28zm1.63-1.01a.75.75 0 110-1.5.75.75 0 010 1.5z" />
    </svg>
  ),
  "C++": ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.5 5.5h-2a6.5 6.5 0 100 13h2v-2.5h-2a4 4 0 110-8h2V5.5zm3.5 3h1.5v2H18v1.5h-1.5v2H15v-2H13.5V10.5H15v-2zm5 0h1.5v2H23v1.5h-1.5v2H20v-2H18.5V10.5H20v-2z" />
    </svg>
  ),
  Java: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 17h13a3 3 0 003-3v-1a3 3 0 00-3-3h-2" />
      <path d="M4 11h11a4 4 0 014 4v0a4 4 0 01-4 4H4a2 2 0 01-2-2v-4a2 2 0 012-2z" />
      <path d="M7 8c1-1 1-3 0-4m5 4c1-1 1-3 0-4m5 4c1-1 1-3 0-4" />
    </svg>
  ),
  "C#": ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.5 5.5h-2a6.5 6.5 0 100 13h2v-2.5h-2a4 4 0 110-8h2V5.5zm4.5 1h1.2v3.2h2.5V8.5H21v2.2h1.5v1.2H21v2.5h1.5v1.2H21v2.2h-1.3v-2.2h-2.5v2.2H16v-2.2h-1.5v-1.2H16v-2.5h-1.5V10.7H16V8.5h1.2v2.2h2.5V8.5H16zm1.2 3.4v2.5h2.5v-2.5h-2.5z" />
    </svg>
  ),
  MongoDB: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 1.5C11.5 2 7 8 7 13.5c0 4 2.5 7.5 5 9 2.5-1.5 5-5 5-9 0-5.5-4.5-11.5-5-12zm0 18.5c-.3 0-.6-.3-.6-.6V4.6c2.8 3.5 3.6 7.6 3.6 8.9 0 3-1.5 5.5-3 6.5z" />
    </svg>
  ),
  BetterAuth: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2L4 6v6c0 5.5 3.5 10.7 8 12 4.5-1.3 8-6.5 8-12V6l-8-4z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
  "Real-ESRGAN": ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 3v3m0 12v3M3 12h3m12 0h3" />
      <rect x="7" y="7" width="10" height="10" rx="3" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  ),
  "Fuse.js": ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.35-4.35M11 8v6m-3-3h6" />
    </svg>
  ),
  Git: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M21.62 10.85L13.15 2.38a2.53 2.53 0 00-3.58 0L7.2 4.75l2.7 2.7a2.12 2.12 0 012.67 2.67l2.6 2.6a2.12 2.12 0 11-1.25 1.25l-2.42-2.42v4.83a2.12 2.12 0 11-1.78 0V11.2a2.12 2.12 0 01-1.14-2.77L6.18 6 2.38 9.8a2.53 2.53 0 000 3.58l8.47 8.47a2.53 2.53 0 003.58 0l7.19-7.19a2.53 2.53 0 000-3.58z" />
    </svg>
  ),
  Github: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  ),
  Vercel: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 1L24 22H0L12 1z" />
    </svg>
  ),
  Netlify: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16.5 12l-4.5 4.5V21l9-9-9-9v4.5l4.5 4.5zm-9 0L12 7.5V3L3 12l9 9v-4.5L7.5 12z" />
    </svg>
  ),
  Antigravity: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="3" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(30 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-30 12 12)" />
    </svg>
  ),
  Vscode: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.5 1.5L8.2 9.4 3.7 6.1 1.5 7.4l4.5 4.6-4.5 4.6 2.2 1.3 4.5-3.3 9.3 7.9 4.5-2.2V3.7l-4.5-2.2zm1.5 15.6l-5.6-4.7 5.6-4.7v9.4z" />
    </svg>
  ),
  "Ms office": ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.5 2H4a2 2 0 00-2 2v16a2 2 0 002 2h9.5V2zM15 2h5a2 2 0 012 2v7.5H15V2zm0 9.5H22V20a2 2 0 01-2 2h-5v-8.5z" />
    </svg>
  ),
};

interface TechItem {
  name: string;
  role: string;
}

interface SkillCategory {
  title: string;
  icon: typeof Layers;
  badgeColor: string;
  description: string;
  technologies: TechItem[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend & UI Architecture",
    icon: Layers,
    badgeColor: "bg-badge-blue-bg text-badge-blue-text border-badge-blue-border",
    description:
      "Crafting pixel-perfect, accessible, and reactive user interfaces with server-side rendering, client routing, and state orchestration.",
    technologies: [
      { name: "React.js", role: "Component trees & custom reactive hooks" },
      { name: "Next.js", role: "App Router, SSR, Server Components & ISR" },
      { name: "TypeScript", role: "Strict type safety, interfaces & generics" },
      { name: "JavaScript", role: "ES6+, async/await, closures & DOM APIs" },
      { name: "Tailwind CSS", role: "Utility-first responsive design tokens" },
      { name: "HTML", role: "Semantic layout, accessibility & SEO" },
      { name: "CSS Flexbox", role: "Multidimensional adaptive layouts" },
    ],
  },
  {
    title: "Core Languages & CS Foundations",
    icon: Code2,
    badgeColor: "bg-badge-purple-bg text-badge-purple-text border-badge-purple-border",
    description:
      "Rigorous computational foundations: data structures, algorithmic efficiency, pointer logic, and object-oriented architectures.",
    technologies: [
      { name: "Data Structures", role: "Trees, Graphs, Hash Maps & Dynamic Programming" },
      { name: "Python", role: "Automation scripts, data pipelines & AI tooling" },
      { name: "C++", role: "Memory management, pointers & algorithmic speed" },
      { name: "Java", role: "OOP principles, enterprise classes & multithreading" },
      { name: "C#", role: ".NET desktop apps & object modeling" },
    ],
  },
  {
    title: "Backend, Databases & AI Engines",
    icon: Cpu,
    badgeColor: "bg-badge-emerald-bg text-badge-emerald-text border-badge-emerald-border",
    description:
      "Authenticated APIs, robust NoSQL data storage, fuzzy search capabilities, and local deep learning model integration.",
    technologies: [
      { name: "MongoDB", role: "NoSQL document schemas & aggregation pipelines" },
      { name: "BetterAuth", role: "Session management & secure authentication" },
      { name: "Real-ESRGAN", role: "AI super-resolution & image upscaling models" },
      { name: "Fuse.js", role: "Sub-millisecond client-side fuzzy search" },
    ],
  },
  {
    title: "Platforms, DevOps & Tools",
    icon: Terminal,
    badgeColor: "bg-badge-amber-bg text-badge-amber-text border-badge-amber-border",
    description:
      "Modern development environments, version control hygiene, continuous deployment pipelines, and intelligent AI agent workflows.",
    technologies: [
      { name: "Git", role: "Branching strategies, rebase & clean commits" },
      { name: "Github", role: "CI/CD actions, repo collaboration & PRs" },
      { name: "Vercel", role: "Edge deployments, preview environments & DNS" },
      { name: "Netlify", role: "Static builds, webhooks & asset hosting" },
      { name: "Antigravity", role: "Agentic coding orchestration & workflows" },
      { name: "Vscode", role: "Workspaces, debugging & extensions" },
      { name: "Ms office", role: "Documentation, presentation & collaboration" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-6xl mx-auto px-6"
      >
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-subtle border border-accent-border mb-3 shadow-xs">
            <Sparkles size={14} className="text-accent" />
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              Technical Stack &amp; Tooling
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-primary tracking-tight mb-4">
            Skills &amp; Technologies
          </h2>

          <p className="text-secondary text-base md:text-lg max-w-2xl mx-auto">
            Comprehensive stack across 23 core technologies, frameworks, and developer tools spanning modern full-stack engineering.
          </p>
        </div>

        {/* 4 Categorized Glass Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="bg-white/70 backdrop-blur-2xl border border-black/[0.06] rounded-3xl p-6 md:p-8 shadow-[0_10px_35px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_45px_rgba(0,0,0,0.06)] hover:border-accent/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between gap-3 mb-4 pb-4 border-b border-black/[0.05]">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-2xl flex items-center justify-center border shadow-xs ${category.badgeColor}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-primary">
                          {category.title}
                        </h3>
                        <span className="text-xs text-muted font-medium">
                          {category.technologies.length} Technologies
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-secondary leading-relaxed mb-6 font-normal">
                    {category.description}
                  </p>

                  {/* Creative Grid of Tech Stack Badges with SVGs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {category.technologies.map((tech) => {
                      const LogoComponent = TechLogos[tech.name];

                      return (
                        <div
                          key={tech.name}
                          className="flex items-center gap-3 p-2.5 rounded-2xl bg-white/60 hover:bg-white border border-black/[0.04] hover:border-accent/40 hover:shadow-xs hover:-translate-y-0.5 transition-all duration-200 group"
                        >
                          {/* Tech Logo */}
                          <div className="w-8 h-8 rounded-xl bg-black/[0.03] group-hover:bg-accent-subtle flex items-center justify-center text-primary group-hover:text-accent transition-colors duration-200 p-1.5 border border-black/[0.04] flex-shrink-0">
                            {LogoComponent && <LogoComponent className="w-full h-full" />}
                          </div>

                          {/* Tech Name & Role */}
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-primary group-hover:text-accent transition-colors duration-150 truncate">
                              {tech.name}
                            </p>
                            <p className="text-[11px] text-muted truncate">
                              {tech.role}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
