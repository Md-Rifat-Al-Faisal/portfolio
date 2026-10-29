"use client";

import { useState } from "react";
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

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-glass backdrop-blur-2xl border-b border-glass-border transition-all duration-300 shadow-[0_2px_20px_rgba(0,0,0,0.03)]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#hero"
            className="text-primary text-lg md:text-xl font-bold tracking-tight hover:opacity-80 transition-opacity flex items-center gap-2"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-accent shadow-sm" />
            MD Rifat Al Faisal
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 bg-glass-subtle p-1.5 rounded-full border border-card-sub-border">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-muted hover:text-primary hover:bg-glass-hover px-4 py-1.5 rounded-full transition-all duration-200 text-sm font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Contact quick CTA on Desktop */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className="bg-btn-primary-bg hover:bg-btn-primary-hover text-btn-primary-text text-xs font-semibold px-4 py-2 rounded-full transition-all duration-200 shadow-sm hover:shadow"
            >
              Let&apos;s Talk
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-primary p-2 rounded-full hover:bg-glass-subtle transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="bg-glass-solid backdrop-blur-2xl border-t border-glass-border px-6 py-5 flex flex-col gap-2 shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-secondary hover:text-primary hover:bg-glass-subtle-hover px-4 py-2.5 rounded-2xl transition-colors text-base font-medium flex items-center justify-between"
            >
              <span>{link.label}</span>
              <span className="text-muted text-sm">→</span>
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="mt-2 text-center bg-btn-primary-bg hover:bg-btn-primary-hover text-btn-primary-text font-medium py-3 rounded-2xl transition-all shadow-md text-sm"
          >
            Let&apos;s Connect
          </a>
        </div>
      </div>
    </nav>
  );
}
