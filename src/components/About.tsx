"use client";

import { motion } from "framer-motion";
import { Compass, Lightbulb, Heart, Sparkles } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-4xl mx-auto px-6"
      >
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-subtle border border-accent-border mb-3 shadow-xs">
            <Sparkles size={14} className="text-accent" />
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              Personal Narrative
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-primary tracking-tight mb-4">
            About Me
          </h2>

          <p className="text-secondary text-base md:text-lg max-w-xl mx-auto">
            A glimpse into my development journey, architectural mindset, and life beyond code.
          </p>
        </div>

        {/* Apple-style Frosted Glass Card */}
        <div className="bg-white/70 backdrop-blur-2xl border border-black/[0.06] rounded-3xl p-8 md:p-12 shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_15px_50px_rgba(0,0,0,0.06)] transition-all duration-300">
          {/* Programming Journey */}
          <div>
            <div className="flex items-center gap-3.5 mb-3">
              <div className="w-10 h-10 rounded-2xl bg-accent-subtle text-accent border border-accent-border flex items-center justify-center flex-shrink-0 shadow-xs">
                <Compass size={20} />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-primary">
                Programming Journey
              </h3>
            </div>
            <p className="text-secondary text-base md:text-lg leading-relaxed pl-0 md:pl-13 font-normal">
              I am a Computer Science and Engineering student at American
              International University-Bangladesh (AIUB) with a deep passion for
              building scalable, user-centric web applications. My programming
              journey evolved from understanding fundamental logic in C++ and
              Java to architecting complex full-stack solutions using the React
              and Next.js ecosystems.
            </p>
          </div>

          <div className="border-b border-black/[0.06] my-8" />

          {/* Work Style & Engineering Focus */}
          <div>
            <div className="flex items-center gap-3.5 mb-3">
              <div className="w-10 h-10 rounded-2xl bg-purple-500/10 text-purple-600 border border-purple-500/20 flex items-center justify-center flex-shrink-0 shadow-xs">
                <Lightbulb size={20} />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-primary">
                Work Style &amp; Engineering Focus
              </h3>
            </div>
            <p className="text-secondary text-base md:text-lg leading-relaxed pl-0 md:pl-13 font-normal">
              I thrive on optimizing workflows, whether that means integrating
              AI tools to write cleaner code or designing sub-millisecond search
              functions.
            </p>
          </div>

          <div className="border-b border-black/[0.06] my-8" />

          {/* Beyond Code */}
          <div>
            <div className="flex items-center gap-3.5 mb-3">
              <div className="w-10 h-10 rounded-2xl bg-rose-500/10 text-rose-600 border border-rose-500/20 flex items-center justify-center flex-shrink-0 shadow-xs">
                <Heart size={20} />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-primary">
                Beyond Code
              </h3>
            </div>
            <p className="text-secondary text-base md:text-lg leading-relaxed pl-0 md:pl-13 font-normal">
              When I am not debugging or deploying applications, I stay active
              with daily home bodyweight workout routines. I also love exploring
              expansive open-world PC games like Red Dead Redemption 2, and I
              spend my downtime absorbing insights from business podcasts and
              documentaries.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
