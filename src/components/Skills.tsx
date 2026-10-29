"use client";

import { motion } from "framer-motion";
import { Monitor, Database, Code2, Sparkles } from "lucide-react";

const categories = [
  {
    title: "Frontend",
    icon: Monitor,
    badgeColor: "bg-badge-blue-bg text-badge-blue-text border-badge-blue-border",
    barGradient: "from-blue-500 to-indigo-600",
    skills: [
      { name: "React", level: 92 },
      { name: "Next.js", level: 90 },
      { name: "Tailwind CSS", level: 95 },
      { name: "TypeScript", level: 86 },
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 92 },
    ],
  },
  {
    title: "Backend & Database",
    icon: Database,
    badgeColor: "bg-badge-purple-bg text-badge-purple-text border-badge-purple-border",
    barGradient: "from-purple-500 to-violet-600",
    skills: [
      { name: "Node.js", level: 88 },
      { name: "Express.js", level: 86 },
      { name: "MongoDB", level: 84 },
    ],
  },
  {
    title: "Languages",
    icon: Code2,
    badgeColor: "bg-badge-emerald-bg text-badge-emerald-text border-badge-emerald-border",
    barGradient: "from-emerald-500 to-teal-600",
    skills: [
      { name: "JavaScript (ES6+)", level: 94 },
      { name: "TypeScript", level: 86 },
      { name: "Python", level: 82 },
      { name: "C++", level: 80 },
      { name: "Java", level: 78 },
      { name: "C#", level: 75 },
    ],
  },
  {
    title: "Tools & AI",
    icon: Sparkles,
    badgeColor: "bg-badge-amber-bg text-badge-amber-text border-badge-amber-border",
    barGradient: "from-amber-500 to-orange-500",
    skills: [
      { name: "Git", level: 90 },
      { name: "Cursor AI", level: 94 },
      { name: "Gemini Pro", level: 92 },
      { name: "Electron", level: 80 },
      { name: "VS Code", level: 95 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent bg-accent-subtle px-3.5 py-1.5 rounded-full border border-accent-border inline-block mb-3">
            Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">
            Skills &amp; Technologies
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category, catIndex) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                viewport={{ once: true }}
                className="bg-glass backdrop-blur-2xl border border-glass-border rounded-3xl p-6 md:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] hover:border-glass-border-hover transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center border ${category.badgeColor}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-primary">
                      {category.title}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {category.skills.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="text-primary text-sm font-medium">
                            {skill.name}
                          </span>
                          <span className="text-muted text-xs font-semibold">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-2 bg-glass-subtle rounded-full overflow-hidden w-full">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            viewport={{ once: true }}
                            className={`h-full rounded-full bg-gradient-to-r ${category.barGradient}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
