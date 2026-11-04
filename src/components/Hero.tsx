"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Download, ArrowUpRight } from "lucide-react";

/* Brand SVG Icons */
const GithubIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

const LinkedinIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const XIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const socialLinks = [
  { icon: GithubIcon, href: "https://github.com/Md-Rifat-Al-Faisal", label: "GitHub" },
  { icon: LinkedinIcon, href: "https://www.linkedin.com/in/md-rifat-al-faisal", label: "LinkedIn" },
  { icon: XIcon, href: "https://x.com/Rft31084328", label: "X (@Rft31084328)" },
  { icon: Mail, href: "mailto:mdrifatalfaisal@gmail.com", label: "Email" },
];

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center pt-28 pb-16 relative">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-6xl mx-auto px-6 w-full"
      >
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">
          {/* Left Column - Intro Typography & Actions */}
          <div className="flex-1 text-center md:text-left">
            {/* Apple-style Frosted Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-subtle border border-accent-border mb-6 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                Full-Stack Web Developer
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-primary tracking-tight mb-4 leading-tight">
              Md. Rifat Al Faisal
            </h1>

            <p className="text-xl md:text-2xl font-medium text-secondary mb-5">
              Crafting fluid, high-performance web experiences.
            </p>

            <p className="text-secondary text-base md:text-lg leading-relaxed mb-8 max-w-xl mx-auto md:mx-0 font-normal">
              Passionate about building scalable, user-centric web applications
              and high-performance digital experiences with modern React and
              Next.js ecosystems.
            </p>

            {/* Action Buttons: Enhanced Apple Pop & Shimmer */}
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start mb-10">
              <a
                href="/resume.pdf"
                download="Md_Rifat_Al_Faisal_Resume.pdf"
                className="relative overflow-hidden group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-primary text-inverted hover:bg-black font-semibold text-sm px-8 py-4 rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.12)] hover:shadow-[0_10px_28px_rgba(0,0,0,0.24)] hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 cursor-pointer"
              >
                {/* Apple Liquid Glass Sheen */}
                <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-out pointer-events-none" />
                <Download size={18} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110" />
                <span className="relative z-10">Download Resume</span>
              </a>

              <a
                href="#projects"
                className="relative overflow-hidden group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/80 hover:bg-white text-primary font-semibold text-sm px-8 py-4 rounded-full border border-black/[0.08] hover:border-accent/40 shadow-xs hover:shadow-[0_8px_25px_rgba(0,113,227,0.16)] hover:scale-[1.03] active:scale-[0.97] transition-all duration-300"
              >
                <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-accent/10 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-out pointer-events-none" />
                <span className="relative z-10">View Projects</span>
                <ArrowUpRight size={17} className="text-muted group-hover:text-accent transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Social Icons in Enhanced Glass Pills */}
            <div className="flex items-center gap-3 justify-center md:justify-start flex-wrap">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-11 h-11 rounded-full bg-white/70 hover:bg-white text-secondary hover:text-accent border border-black/[0.06] hover:border-accent/40 shadow-xs hover:shadow-[0_6px_20px_rgba(0,113,227,0.2)] hover:-translate-y-1 hover:scale-110 active:scale-95 transition-all duration-200 flex items-center justify-center"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column - Apple Glass Framed Profile Photo */}
          <div className="flex-shrink-0">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Outer Ethereal Halo */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-accent/15 via-blue-400/10 to-purple-400/15 rounded-full blur-2xl -z-10" />

              {/* Glass Frame Container */}
              <div className="p-3 rounded-full bg-white/60 backdrop-blur-2xl border border-white/80 shadow-[0_20px_60px_rgba(0,0,0,0.06)] hover:shadow-[0_25px_70px_rgba(0,113,227,0.12)] transition-shadow duration-500">
                <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full overflow-hidden border border-black/[0.05]">
                  <Image
                    src="/profile.png"
                    alt="Md. Rifat Al Faisal"
                    fill
                    priority
                    sizes="(max-width: 640px) 224px, (max-width: 768px) 256px, 288px"
                    className="object-cover hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
