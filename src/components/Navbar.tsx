"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/75 backdrop-blur-2xl border-b border-black/[0.06] shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
          : "bg-white/40 backdrop-blur-xl border-b border-black/[0.03]"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo with Apple Minimalist Style */}
          <a
            href="#hero"
            className="inline-flex items-center gap-2.5 font-semibold text-primary text-base tracking-tight hover:opacity-80 transition-opacity"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_8px_rgba(0,113,227,0.5)]" />
            <span>Md. Rifat Al Faisal</span>
          </a>

          {/* Desktop Navigation Links — Frosted Capsule */}
          <div className="hidden md:flex items-center gap-1 bg-black/[0.03] p-1 rounded-full border border-black/[0.05]">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-secondary hover:text-primary hover:bg-white/90 text-sm font-medium px-4 py-1.5 rounded-full transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className="relative overflow-hidden group inline-flex items-center gap-1.5 bg-primary text-inverted hover:bg-black text-sm font-semibold px-5 py-2 rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.12)] hover:shadow-[0_6px_20px_rgba(0,113,227,0.25)] hover:scale-[1.04] active:scale-[0.96] transition-all duration-300"
            >
              <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-out pointer-events-none" />
              <span className="relative z-10">Contact Me</span>
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-full bg-black/[0.04] text-primary hover:bg-black/[0.08] active:scale-95 transition-all"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="bg-white/90 backdrop-blur-2xl border-t border-black/[0.06] px-6 py-5 flex flex-col gap-2 shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-secondary hover:text-primary font-medium text-base px-4 py-2.5 rounded-2xl hover:bg-black/[0.03] transition-colors flex items-center justify-between"
            >
              <span>{link.label}</span>
              <span className="text-muted text-sm">→</span>
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="mt-2 text-center bg-primary text-inverted font-medium py-3 rounded-2xl shadow-sm active:scale-95 transition-all text-sm"
          >
            Contact Me
          </a>
        </div>
      </div>
    </nav>
  );
}
