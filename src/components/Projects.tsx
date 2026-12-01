"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  RotateCw,
  Sparkles,
  X,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Layers,
} from "lucide-react";
import {
  projects as allProjects,
  featuredProjects,
  type ProjectItem,
} from "@/data/projects";

const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

const categories = ["All", "Full-Stack", "Web Tools", "AI & Desktop"] as const;

interface ProjectsProps {
  showAll?: boolean;
}

export default function Projects({ showAll = false }: ProjectsProps) {
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("All");

  const toggleFlip = (id: number) => {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const baseProjects: ProjectItem[] = showAll ? allProjects : featuredProjects;
  const displayedProjects =
    showAll && activeCategory !== "All"
      ? baseProjects.filter((p) => p.category === activeCategory)
      : baseProjects;

  const activeProject = allProjects.find((p) => p.id === selectedProject);

  return (
    <section
      id="projects"
      className={showAll ? "pt-32 pb-24 relative min-h-screen" : "py-24 relative"}
    >
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-6xl mx-auto px-6"
      >
        {showAll && (
          <div className="mb-8">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:text-accent bg-white/70 hover:bg-white px-4 py-2 rounded-full border border-black/[0.06] hover:border-accent/40 shadow-xs hover:shadow-sm hover:-translate-x-0.5 transition-all duration-200"
            >
              <ArrowLeft size={15} />
              <span>Back to Portfolio</span>
            </Link>
          </div>
        )}

        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-subtle border border-accent-border mb-3 shadow-xs">
            <Sparkles size={14} className="text-accent" />
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              {showAll ? "Complete Archive" : "Portfolio Work"}
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-primary tracking-tight mb-4">
            {showAll ? "All Projects" : "Featured Projects"}
          </h2>

          <p className="text-secondary text-base md:text-lg max-w-2xl mx-auto">
            {showAll
              ? `Exploring all ${allProjects.length} shipped applications across full-stack marketplaces, civic platforms, developer tools, and desktop AI.`
              : "Architected for scalability, responsiveness, and speed."}{" "}
            Click{" "}
            <span className="text-accent font-semibold inline-flex items-center gap-1">
              Flip <RotateCw size={14} className="inline" />
            </span>{" "}
            to inspect architectural challenges and engineering roadmaps.
          </p>

          {/* Category Filter Pills on /projects */}
          {showAll && (
            <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
              {categories.map((category) => {
                const count =
                  category === "All"
                    ? allProjects.length
                    : allProjects.filter((p) => p.category === category).length;
                const isActive = activeCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-200 cursor-pointer active:scale-95 ${
                      isActive
                        ? "bg-primary text-inverted border-primary shadow-sm"
                        : "bg-white/70 hover:bg-white text-secondary hover:text-primary border-black/[0.06] hover:border-accent/40 shadow-xs"
                    }`}
                  >
                    {category} ({count})
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 3D Flip Project Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-2000">
          {displayedProjects.map((project) => {
            const isFlipped = !!flippedCards[project.id];

            return (
              <div key={project.id} className="relative min-h-[550px] w-full">
                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
                  className="w-full h-full transform-style-3d relative rounded-3xl"
                >
                  {/* FRONT SIDE */}
                  <div
                    className={`absolute inset-0 backface-hidden bg-white/70 backdrop-blur-2xl border border-black/[0.06] rounded-3xl overflow-hidden shadow-[0_10px_35px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:border-accent/40 transition-shadow duration-300 flex flex-col justify-between group ${
                      isFlipped ? "pointer-events-none" : ""
                    }`}
                  >
                    <div>
                      {/* Project Image */}
                      <div className="relative h-48 w-full overflow-hidden bg-black/[0.02]">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                        <div className="absolute top-3.5 right-3.5 flex items-center gap-2">
                          <span
                            className={`text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full border shadow-xs backdrop-blur-md ${project.badgeColor}`}
                          >
                            {project.tagline}
                          </span>
                        </div>
                      </div>

                      {/* Card Content */}
                      <div className="p-6">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors">
                            {project.title}
                          </h3>
                          {/* Flip Button on Front */}
                          <button
                            type="button"
                            onClick={() => toggleFlip(project.id)}
                            className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-black/[0.04] hover:bg-accent-subtle text-muted hover:text-accent border border-black/[0.05] hover:border-accent-border transition-all active:scale-95 cursor-pointer"
                            title="Flip to view architecture"
                          >
                            <RotateCw size={12} />
                            <span>Flip</span>
                          </button>
                        </div>

                        <p className="text-secondary text-sm leading-relaxed mb-4 font-normal">
                          {project.description}
                        </p>

                        {/* Tech Badges */}
                        <div className="flex flex-wrap gap-1.5 mb-2">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="text-xs font-medium px-2.5 py-1 rounded-lg bg-black/[0.03] text-secondary border border-black/[0.04]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="p-6 pt-0">
                      <div className="flex items-center gap-2 pt-4 border-t border-black/[0.05]">
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="relative overflow-hidden group/btn flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold py-2.5 rounded-full bg-primary text-inverted hover:bg-black hover:scale-[1.03] active:scale-[0.97] shadow-xs hover:shadow-[0_6px_20px_rgba(0,113,227,0.22)] transition-all duration-300"
                        >
                          <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover/btn:translate-x-[300%] transition-transform duration-1000 ease-out pointer-events-none" />
                          <ExternalLink
                            size={13}
                            className="relative z-10 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                          />
                          <span className="relative z-10">Live Demo</span>
                        </a>

                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-3.5 py-2.5 rounded-full bg-white/70 hover:bg-white text-primary border border-black/[0.06] hover:border-accent/40 shadow-xs hover:shadow-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-200"
                          title="View Source Code"
                        >
                          <GithubIcon size={14} />
                          <span>Code</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project.id)}
                          className="inline-flex items-center justify-center text-xs font-semibold p-2.5 rounded-full bg-accent-subtle hover:bg-accent text-accent hover:text-white border border-accent-border hover:scale-110 active:scale-95 transition-all duration-200 shadow-xs hover:shadow-[0_4px_14px_rgba(0,113,227,0.25)] cursor-pointer"
                          title="Open Detailed Modal"
                        >
                          <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* BACK SIDE (Architecture & Challenges) */}
                  <div
                    className={`absolute inset-0 backface-hidden rotate-y-180 bg-white/95 backdrop-blur-3xl border border-accent/30 rounded-3xl p-6 md:p-7 shadow-[0_16px_50px_rgba(0,113,227,0.08)] flex flex-col justify-between ${
                      !isFlipped ? "pointer-events-none" : ""
                    }`}
                  >
                    <div>
                      {/* Back Header */}
                      <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-black/[0.06]">
                        <div>
                          <h3 className="text-lg font-bold text-primary">
                            {project.title}
                          </h3>
                          <span className="text-xs font-semibold text-accent">
                            Engineering Blueprint
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleFlip(project.id)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-accent text-white hover:bg-accent-hover transition-all active:scale-95 cursor-pointer shadow-xs"
                        >
                          <RotateCw size={12} />
                          <span>Flip Front</span>
                        </button>
                      </div>

                      {/* Technical Challenges */}
                      <div className="mb-4">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-primary mb-1">
                          <CheckCircle2 size={13} className="text-accent" />
                          <span>Challenges &amp; Solutions</span>
                        </div>
                        <p className="text-xs text-secondary leading-relaxed bg-black/[0.02] p-3 rounded-2xl border border-black/[0.04]">
                          {project.challenges}
                        </p>
                      </div>

                      {/* Future Roadmap */}
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-bold text-primary mb-1">
                          <Sparkles size={13} className="text-purple-600" />
                          <span>Roadmap &amp; Planned Features</span>
                        </div>
                        <p className="text-xs text-secondary leading-relaxed bg-black/[0.02] p-3 rounded-2xl border border-black/[0.04]">
                          {project.futurePlans}
                        </p>
                      </div>
                    </div>

                    {/* Back Links */}
                    <div className="pt-4 border-t border-black/[0.05] flex items-center gap-2">
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold py-2.5 rounded-full bg-accent text-white hover:bg-accent-hover transition-all shadow-xs"
                      >
                        <ExternalLink size={13} />
                        <span>Open Live App</span>
                      </a>
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-full bg-black/[0.04] hover:bg-black/[0.08] text-primary border border-black/[0.06] transition-all"
                      >
                        <GithubIcon size={14} />
                        <span>Repo</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* View All Projects CTA on Homepage */}
        {!showAll && (
          <div className="mt-14 flex justify-center">
            <Link
              href="/projects"
              className="relative overflow-hidden group inline-flex items-center gap-3 bg-white/80 hover:bg-white text-primary font-semibold text-sm px-8 py-4 rounded-full border border-black/[0.08] hover:border-accent/40 shadow-[0_8px_25px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_35px_rgba(0,113,227,0.16)] hover:scale-[1.03] active:scale-[0.97] transition-all duration-300"
            >
              <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-accent/10 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-out pointer-events-none" />
              <Layers
                size={17}
                className="text-accent transition-transform duration-300 group-hover:scale-110"
              />
              <span className="relative z-10">
                View All Projects ({allProjects.length})
              </span>
              <ArrowRight
                size={17}
                className="text-muted group-hover:text-accent transition-all duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        )}

        {/* Apple Frosted Modal Dialog */}
        <AnimatePresence>
          {activeProject && (
            <motion.div
              className="fixed inset-0 z-50 bg-black/35 backdrop-blur-md flex items-center justify-center p-4 md:p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white/95 backdrop-blur-3xl border border-black/[0.08] rounded-3xl max-w-2xl w-full p-6 md:p-8 shadow-[0_25px_70px_rgba(0,0,0,0.15)] relative max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-5 right-5 p-2 rounded-full bg-black/[0.05] hover:bg-black/[0.1] text-secondary hover:text-primary transition-all active:scale-95 cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>

                <div className="relative h-56 sm:h-64 w-full rounded-2xl overflow-hidden mb-6 border border-black/[0.05]">
                  <Image
                    src={activeProject.image}
                    alt={activeProject.title}
                    fill
                    className="object-cover object-top"
                  />
                  <div className="absolute top-3 left-3">
                    <span
                      className={`text-xs font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-full border shadow-xs backdrop-blur-md ${activeProject.badgeColor}`}
                    >
                      {activeProject.tagline}
                    </span>
                  </div>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-primary mb-2">
                  {activeProject.title}
                </h3>
                <p className="text-secondary text-base mb-5 font-normal">
                  {activeProject.description}
                </p>

                <div className="mb-5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                    Technologies Employed
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium px-3 py-1 rounded-full bg-accent-subtle text-accent border border-accent-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="p-4 rounded-2xl bg-black/[0.02] border border-black/[0.04]">
                    <h4 className="text-xs font-bold text-primary mb-1">
                      Key Engineering Challenges &amp; Architectural Decisions
                    </h4>
                    <p className="text-sm text-secondary leading-relaxed font-normal">
                      {activeProject.challenges}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-black/[0.02] border border-black/[0.04]">
                    <h4 className="text-xs font-bold text-primary mb-1">
                      Future Improvements &amp; Roadmap
                    </h4>
                    <p className="text-sm text-secondary leading-relaxed font-normal">
                      {activeProject.futurePlans}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <a
                    href={activeProject.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative overflow-hidden group w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 bg-primary text-inverted hover:bg-black font-semibold text-sm py-3.5 px-6 rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.12)] hover:shadow-[0_10px_25px_rgba(0,113,227,0.25)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                  >
                    <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-out pointer-events-none" />
                    <ExternalLink
                      size={16}
                      className="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                    <span className="relative z-10">Visit Live Application</span>
                  </a>

                  <a
                    href={activeProject.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-black/[0.04] text-primary font-semibold text-sm py-3.5 px-6 rounded-full border border-black/[0.08] hover:border-accent/40 shadow-xs hover:shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                  >
                    <GithubIcon size={16} />
                    <span>View GitHub Repository</span>
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
