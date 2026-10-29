"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Download } from "lucide-react";

/* Custom SVG icon components for brand icons */
const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const TwitterIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const socialLinks = [
  { icon: GithubIcon, href: "https://github.com/yourusername", label: "GitHub" },
  { icon: LinkedinIcon, href: "https://www.linkedin.com/in/md-rifat-al-faisal", label: "LinkedIn" },
  { icon: TwitterIcon, href: "https://twitter.com", label: "Twitter" },
  { icon: Mail, href: "mailto:mdrifatalfaisal@gmail.com", label: "Email" },
];

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">
          {/* Left Side - Text Content */}
          <motion.div
            className="flex-1 text-center md:text-left"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Pill badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-glass backdrop-blur-xl border border-glass-border shadow-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-badge-emerald-text animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
                Full-Stack Web Developer
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary tracking-tight mb-4">
              MD Rifat Al Faisal
            </h1>

            <p className="text-xl md:text-2xl text-accent font-medium mb-6">
              Crafting fluid, high-performance web experiences.
            </p>

            <p className="text-secondary text-base md:text-lg leading-relaxed mb-8 max-w-xl mx-auto md:mx-0">
              Passionate about building scalable, user-centric web applications
              and high-performance digital experiences with modern React and
              Next.js ecosystems.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start mb-10">
              {/* Download Resume Button with native download attribute */}
              <a
                href="/resume.pdf"
                download="MD_Rifat_Al_Faisal_Resume.pdf"
                className="inline-flex items-center gap-2 bg-btn-primary-bg hover:bg-btn-primary-hover text-btn-primary-text font-medium px-8 py-3.5 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
              >
                <Download size={18} />
                Download Resume
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 bg-btn-secondary-bg hover:bg-btn-secondary-hover text-btn-secondary-text font-medium px-7 py-3.5 rounded-2xl border border-btn-secondary-border backdrop-blur-xl transition-all duration-300 shadow-sm hover:shadow"
              >
                View Projects
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3.5 justify-center md:justify-start">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-11 h-11 rounded-2xl bg-glass hover:bg-glass-hover backdrop-blur-xl border border-glass-border hover:border-glass-border-hover text-muted hover:text-primary shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-center hover:scale-105"
                >
                  <social.icon size={19} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Next.js Image with Frame */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          >
            <div className="relative group">
              {/* Soft ambient background glow */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-accent-subtle via-badge-purple-bg to-badge-rose-bg rounded-full blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              {/* Glassmorphism frame */}
              <div className="relative p-3 rounded-full bg-glass backdrop-blur-2xl border border-glass-ring shadow-[0_20px_50px_rgba(0,0,0,0.08)] ring-4 ring-glass-ring transition-transform duration-500 group-hover:scale-[1.02]">
                <div className="w-56 h-56 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full overflow-hidden relative shadow-inner">
                  <Image
                    src="/profile.png"
                    alt="MD Rifat Al Faisal"
                    width={400}
                    height={400}
                    priority
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
