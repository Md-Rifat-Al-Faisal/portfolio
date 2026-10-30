"use client";

import { motion } from "framer-motion";
import { Send, Mail, Phone, MessageCircle, MapPin, Sparkles } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative">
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
              Let&apos;s Connect
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-primary tracking-tight mb-4">
            Get In Touch
          </h2>

          <p className="text-secondary text-base md:text-lg max-w-xl mx-auto">
            Have a project in mind, need freelance engineering, or just want to chat tech?
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Form Card */}
          <div className="bg-white/70 backdrop-blur-2xl border border-black/[0.06] rounded-3xl p-8 shadow-[0_10px_35px_rgba(0,0,0,0.03)] hover:shadow-[0_15px_45px_rgba(0,0,0,0.06)] transition-all duration-300">
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="mb-5">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted mb-2 block">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-white/80 border border-black/[0.08] rounded-2xl px-4 py-3.5 text-primary placeholder:text-muted focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all text-sm"
                />
              </div>

              <div className="mb-5">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted mb-2 block">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  className="w-full bg-white/80 border border-black/[0.08] rounded-2xl px-4 py-3.5 text-primary placeholder:text-muted focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all text-sm"
                />
              </div>

              <div className="mb-6">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted mb-2 block">
                  Message
                </label>
                <textarea
                  rows={5}
                  placeholder="Tell me about your project or say hello..."
                  className="w-full bg-white/80 border border-black/[0.08] rounded-2xl px-4 py-3.5 text-primary placeholder:text-muted focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-inverted hover:bg-black font-medium py-3.5 rounded-full shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
              >
                <Send size={16} />
                <span>Send Message</span>
              </button>
            </form>
          </div>

          {/* Contact Info Card */}
          <div className="bg-white/70 backdrop-blur-2xl border border-black/[0.06] rounded-3xl p-8 flex flex-col justify-between shadow-[0_10px_35px_rgba(0,0,0,0.03)] hover:shadow-[0_15px_45px_rgba(0,0,0,0.06)] transition-all duration-300">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-3">
                Direct Contact
              </h3>
              <p className="text-secondary text-sm leading-relaxed mb-8 font-normal">
                I am actively open to freelance contracts, full-stack opportunities,
                and technical collaborations across Bangladesh and remote worldwide.
              </p>

              <div className="space-y-3.5">
                {/* Email */}
                <a
                  href="mailto:mdrifatalfaisal@gmail.com"
                  className="flex items-center gap-4 group p-3.5 rounded-2xl bg-white/60 hover:bg-white border border-black/[0.05] hover:border-accent/40 shadow-xs hover:shadow-sm hover:-translate-y-0.5 transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-badge-blue-bg text-badge-blue-text border border-badge-blue-border flex items-center justify-center flex-shrink-0 shadow-xs">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-muted font-semibold">
                      Email
                    </p>
                    <p className="text-primary font-semibold text-sm sm:text-base group-hover:text-accent transition-colors">
                      mdrifatalfaisal@gmail.com
                    </p>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href="tel:+8801706824376"
                  className="flex items-center gap-4 group p-3.5 rounded-2xl bg-white/60 hover:bg-white border border-black/[0.05] hover:border-accent/40 shadow-xs hover:shadow-sm hover:-translate-y-0.5 transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-badge-emerald-bg text-badge-emerald-text border border-badge-emerald-border flex items-center justify-center flex-shrink-0 shadow-xs">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-muted font-semibold">
                      Phone
                    </p>
                    <p className="text-primary font-semibold text-sm sm:text-base group-hover:text-accent transition-colors">
                      +880 1706824376
                    </p>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/8801706824376"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group p-3.5 rounded-2xl bg-white/60 hover:bg-white border border-black/[0.05] hover:border-accent/40 shadow-xs hover:shadow-sm hover:-translate-y-0.5 transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-badge-emerald-bg text-badge-emerald-text border border-badge-emerald-border flex items-center justify-center flex-shrink-0 shadow-xs">
                    <MessageCircle size={18} />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-muted font-semibold">
                      WhatsApp
                    </p>
                    <p className="text-primary font-semibold text-sm sm:text-base group-hover:text-accent transition-colors">
                      +880 1706824376
                    </p>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-white/60 border border-black/[0.05]">
                  <div className="w-11 h-11 rounded-xl bg-badge-purple-bg text-badge-purple-text border border-badge-purple-border flex items-center justify-center flex-shrink-0 shadow-xs">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-muted font-semibold">
                      Location
                    </p>
                    <p className="text-primary font-semibold text-sm sm:text-base">
                      Dhaka, Bangladesh
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-black/[0.06]">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-accent bg-accent-subtle border border-accent-border px-4 py-2 rounded-full">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span>Available for Freelance &amp; Contract Work</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
