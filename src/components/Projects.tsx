"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X } from "lucide-react";

const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

const projects = [
  {
    id: 1,
    title: "Bazar Dor",
    description: "Full-Stack Next.js E-Commerce Platform",
    image: "/projects/bazar-dor.png",
    tagline: "E-Commerce",
    techStack: [
      "Next.js App Router",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "BetterAuth",
    ],
    challenges:
      "Managing secure user authentication sessions and implementing highly efficient, dynamic client-side product routing and sorting.",
    futurePlans:
      "Integrating a live payment gateway and an admin dashboard for inventory management.",
    liveLink: "#",
    githubLink: "#",
  },
  {
    id: 2,
    title: "RenoCalcHub",
    description: "High-Performance Construction Calculator Suite",
    image: "/projects/renocalchub.png",
    tagline: "Calculators & Utilities",
    techStack: [
      "JavaScript",
      "HTML/CSS",
      "Tailwind CSS",
      "Python (automation)",
      "Fuse.js",
    ],
    challenges:
      "Processing complex mathematical logic across 27+ distinct calculators while maintaining sub-millisecond search speeds using Fuse.js.",
    futurePlans:
      "Converting the architecture to React/Next.js for easier component reuse and adding user accounts to save calculation history.",
    liveLink: "#",
    githubLink: "#",
  },
  {
    id: 3,
    title: "ArtScale",
    description: "AI-Powered Image Upscaling Desktop App",
    image: "/projects/artscale.png",
    tagline: "Desktop & AI Tool",
    techStack: ["React", "Electron", "Python", "Real-ESRGAN"],
    challenges:
      "Bridging a Python-based AI model with a React frontend inside a unified desktop application environment.",
    futurePlans:
      "Adding batch processing capabilities and cloud-sync functionality for upscaled assets.",
    liveLink: "#",
    githubLink: "#",
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const activeProject = projects.find((p) => p.id === selectedProject);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent bg-accent-subtle px-3.5 py-1.5 rounded-full border border-accent-border inline-block mb-3">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">
            Featured Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="group bg-glass backdrop-blur-2xl border border-glass-border rounded-3xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_50px_rgba(0,0,0,0.08)] hover:border-glass-border-hover transition-all duration-300 flex flex-col justify-between cursor-pointer"
              onClick={() => setSelectedProject(project.id)}
            >
              <div>
                {/* Image Container with hover-zoom effect */}
                <div className="relative h-52 w-full overflow-hidden bg-glass-subtle border-b border-glass-border">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="text-[11px] font-semibold tracking-wide uppercase px-3 py-1 rounded-full bg-glass-solid text-primary backdrop-blur-md border border-glass-border shadow-sm">
                      {project.tagline}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-secondary text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2.5 py-1 rounded-full bg-glass-subtle text-secondary border border-card-sub-border font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-0">
                <button
                  type="button"
                  className="w-full text-center text-sm font-semibold py-2.5 rounded-2xl bg-glass-subtle group-hover:bg-btn-primary-bg group-hover:text-btn-primary-text text-primary transition-all duration-200 border border-card-sub-border shadow-sm"
                >
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Glassmorphism Modal / Dialog */}
        <AnimatePresence>
          {activeProject && (
            <motion.div
              className="fixed inset-0 z-50 bg-backdrop-overlay backdrop-blur-md flex items-center justify-center p-4 md:p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="relative max-w-2xl w-full bg-glass-solid backdrop-blur-3xl border border-glass-border rounded-3xl p-6 md:p-8 max-h-[90vh] overflow-y-auto shadow-2xl text-primary"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  className="absolute top-5 right-5 w-9 h-9 rounded-full bg-glass-subtle hover:bg-glass-subtle-hover flex items-center justify-center text-muted hover:text-primary transition-all border border-card-sub-border"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>

                <div className="mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent bg-accent-subtle px-3 py-1 rounded-full border border-accent-border">
                    {activeProject.tagline}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-primary mt-3 mb-1">
                  {activeProject.title}
                </h3>
                <p className="text-secondary font-medium text-base mb-6">
                  {activeProject.description}
                </p>

                {/* Main Tech Stack */}
                <div className="mb-6">
                  <p className="text-xs uppercase tracking-wider text-muted font-semibold mb-2.5">
                    Main Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium px-3 py-1.5 rounded-full bg-glass-subtle text-primary border border-card-sub-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex flex-wrap gap-3.5 mb-8">
                  <a
                    href={activeProject.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-accent hover:bg-accent-hover text-inverted px-6 py-2.5 rounded-2xl transition-all flex items-center gap-2 text-sm font-semibold shadow-sm hover:shadow"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                  <a
                    href={activeProject.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-btn-secondary-bg hover:bg-btn-secondary-hover text-btn-secondary-text border border-btn-secondary-border px-6 py-2.5 rounded-2xl transition-all flex items-center gap-2 text-sm font-semibold"
                  >
                    <GithubIcon size={16} />
                    GitHub Repo
                  </a>
                </div>

                {/* Subsections: Challenges Faced & Future Plans */}
                <div className="space-y-4 pt-4 border-t border-divider">
                  <div className="bg-card-sub border border-card-sub-border rounded-2xl p-5">
                    <h4 className="text-base font-bold text-primary mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-badge-purple-text" />
                      Challenges Faced
                    </h4>
                    <p className="text-secondary text-sm leading-relaxed">
                      {activeProject.challenges}
                    </p>
                  </div>

                  <div className="bg-card-sub border border-card-sub-border rounded-2xl p-5">
                    <h4 className="text-base font-bold text-primary mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-accent" />
                      Future Plans
                    </h4>
                    <p className="text-secondary text-sm leading-relaxed">
                      {activeProject.futurePlans}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
