"use client";

import { motion } from "framer-motion";
import { Compass, Lightbulb, Heart } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent bg-accent-subtle px-3.5 py-1.5 rounded-full border border-accent-border inline-block mb-3">
            Background
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">
            About Me
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-glass backdrop-blur-2xl border border-glass-border rounded-3xl p-8 md:p-12 shadow-[0_10px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_15px_50px_rgba(0,0,0,0.06)] transition-all duration-300"
        >
          {/* Programming Journey */}
          <div>
            <h3 className="text-xl font-bold text-primary mb-3 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-badge-blue-bg text-badge-blue-text flex items-center justify-center">
                <Compass size={18} />
              </span>
              Programming Journey
            </h3>
            <p className="text-secondary text-base md:text-lg leading-relaxed">
              I am a Computer Science and Engineering student at American
              International University-Bangladesh (AIUB) with a deep passion for
              building scalable, user-centric web applications. My programming
              journey evolved from understanding fundamental logic in C++ and
              Java to architecting complex full-stack solutions using the React
              and Next.js ecosystems.
            </p>
          </div>

          <div className="h-px bg-divider my-8" />

          {/* Work Style & Engineering Focus */}
          <div>
            <h3 className="text-xl font-bold text-primary mb-3 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-badge-purple-bg text-badge-purple-text flex items-center justify-center">
                <Lightbulb size={18} />
              </span>
              Work Style &amp; Engineering Focus
            </h3>
            <p className="text-secondary text-base md:text-lg leading-relaxed">
              I thrive on optimizing workflows, whether that means integrating
              AI tools to write cleaner code or designing sub-millisecond search
              functions.
            </p>
          </div>

          <div className="h-px bg-divider my-8" />

          {/* Beyond Code */}
          <div>
            <h3 className="text-xl font-bold text-primary mb-3 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-badge-rose-bg text-badge-rose-text flex items-center justify-center">
                <Heart size={18} />
              </span>
              Beyond Code
            </h3>
            <p className="text-secondary text-base md:text-lg leading-relaxed">
              When I am not debugging or deploying applications, I stay active
              with daily home bodyweight workout routines. I also love exploring
              expansive open-world PC games like Red Dead Redemption 2, and I
              spend my downtime absorbing insights from business podcasts and
              documentaries.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
