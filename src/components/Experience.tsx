"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase } from "lucide-react";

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
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent bg-accent-subtle px-3.5 py-1.5 rounded-full border border-accent-border inline-block mb-3">
            Milestones
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">
            Education &amp; Experience
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Education Column */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-badge-purple-bg border border-badge-purple-border flex items-center justify-center text-badge-purple-text">
                <GraduationCap className="w-5 h-5" />
              </div>
              Education
            </h3>

            {education.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-glass backdrop-blur-2xl border border-glass-border rounded-3xl p-6 md:p-8 mb-4 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] hover:border-glass-border-hover transition-all duration-300"
              >
                <span className="text-xs font-semibold bg-badge-purple-bg text-badge-purple-text px-3 py-1 rounded-full inline-block mb-3 border border-badge-purple-border">
                  {item.year}
                </span>
                <p className="text-xl font-bold text-primary mb-1">
                  {item.degree}
                </p>
                <p className="text-secondary text-sm font-medium mb-3">
                  {item.institution}
                </p>
                <p className="text-muted text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Experience Column */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-badge-blue-bg border border-badge-blue-border flex items-center justify-center text-badge-blue-text">
                <Briefcase className="w-5 h-5" />
              </div>
              Experience
            </h3>

            {experience.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-glass backdrop-blur-2xl border border-glass-border rounded-3xl p-6 md:p-8 mb-4 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] hover:border-glass-border-hover transition-all duration-300"
              >
                <span className="text-xs font-semibold bg-badge-blue-bg text-badge-blue-text px-3 py-1 rounded-full inline-block mb-3 border border-badge-blue-border">
                  {item.year}
                </span>
                <p className="text-xl font-bold text-primary mb-1">
                  {item.role}
                </p>
                <p className="text-secondary text-sm font-medium mb-3">
                  {item.company}
                </p>
                <p className="text-muted text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
