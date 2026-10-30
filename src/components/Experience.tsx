"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Sparkles } from "lucide-react";

const education = [
  {
    year: "Undergraduate / Ongoing",
    degree: "BSc in Computer Science and Engineering",
    institution: "American International University-Bangladesh (AIUB)",
    description:
      "Deepening core knowledge in computer science, software engineering, algorithms, data structures, and modern full-stack application development.",
  },
];

const experience = [
  {
    year: "December 2025 – Present",
    role: "Full-Stack Web Developer (Freelance)",
    company: "Self-Employed / Remote",
    description:
      "Architected and deployed multiple full-stack web applications and static tools using React, Next.js, and Node.js. Focused on optimizing UI/UX with Tailwind CSS and integrating modern backend architectures.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-6xl mx-auto px-6"
      >
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-subtle border border-accent-border mb-3 shadow-xs">
            <Sparkles size={14} className="text-accent" />
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              Career Trajectory
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-primary tracking-tight mb-4">
            Education &amp; Experience
          </h2>

          <p className="text-secondary text-base md:text-lg max-w-xl mx-auto">
            Academic groundwork and real-world software engineering practice.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Education Column */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-badge-purple-bg text-badge-purple-text border border-badge-purple-border flex items-center justify-center shadow-xs">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold text-primary">Education</h3>
            </div>

            {education.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/70 backdrop-blur-2xl border border-black/[0.06] rounded-3xl p-6 md:p-8 mb-6 shadow-[0_10px_35px_rgba(0,0,0,0.03)] hover:shadow-[0_15px_45px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300"
              >
                <span className="text-xs font-semibold bg-badge-purple-bg text-badge-purple-text border border-badge-purple-border px-3 py-1 rounded-full inline-block mb-3">
                  {item.year}
                </span>
                <p className="text-xl font-bold text-primary mb-1">
                  {item.degree}
                </p>
                <p className="text-accent font-semibold text-sm mb-3">
                  {item.institution}
                </p>
                <p className="text-secondary text-sm leading-relaxed font-normal">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Experience Column */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-badge-blue-bg text-badge-blue-text border border-badge-blue-border flex items-center justify-center shadow-xs">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold text-primary">Experience</h3>
            </div>

            {experience.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/70 backdrop-blur-2xl border border-black/[0.06] rounded-3xl p-6 md:p-8 mb-6 shadow-[0_10px_35px_rgba(0,0,0,0.03)] hover:shadow-[0_15px_45px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300"
              >
                <span className="text-xs font-semibold bg-badge-blue-bg text-badge-blue-text border border-badge-blue-border px-3 py-1 rounded-full inline-block mb-3">
                  {item.year}
                </span>
                <p className="text-xl font-bold text-primary mb-1">
                  {item.role}
                </p>
                <p className="text-accent font-semibold text-sm mb-3">
                  {item.company}
                </p>
                <p className="text-secondary text-sm leading-relaxed font-normal">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
