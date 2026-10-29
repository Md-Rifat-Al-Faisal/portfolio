"use client";

import { motion } from "framer-motion";
import { Send, Mail, Phone, MessageCircle, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent bg-accent-subtle px-3.5 py-1.5 rounded-full border border-accent-border inline-block mb-3">
            Inquiries
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">
            Get In Touch
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-glass backdrop-blur-2xl border border-glass-border rounded-3xl p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] hover:border-glass-border-hover transition-all duration-300"
          >
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="mb-6">
                <label className="text-xs font-semibold uppercase tracking-wider text-secondary mb-2 block">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-input border border-input-border rounded-2xl px-4 py-3.5 text-primary placeholder-muted focus:outline-none focus:border-accent focus:bg-input-focus focus:ring-4 focus:ring-accent-subtle transition-all text-sm"
                />
              </div>
              <div className="mb-6">
                <label className="text-xs font-semibold uppercase tracking-wider text-secondary mb-2 block">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  className="w-full bg-input border border-input-border rounded-2xl px-4 py-3.5 text-primary placeholder-muted focus:outline-none focus:border-accent focus:bg-input-focus focus:ring-4 focus:ring-accent-subtle transition-all text-sm"
                />
              </div>
              <div className="mb-6">
                <label className="text-xs font-semibold uppercase tracking-wider text-secondary mb-2 block">
                  Message
                </label>
                <textarea
                  rows={5}
                  placeholder="Tell me about your project or say hello..."
                  className="w-full bg-input border border-input-border rounded-2xl px-4 py-3.5 text-primary placeholder-muted focus:outline-none focus:border-accent focus:bg-input-focus focus:ring-4 focus:ring-accent-subtle transition-all text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-btn-primary-bg hover:bg-btn-primary-hover text-btn-primary-text font-semibold py-3.5 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg active:scale-[0.99] text-sm"
              >
                <Send size={16} />
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-glass backdrop-blur-2xl border border-glass-border rounded-3xl p-8 flex flex-col justify-between shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] hover:border-glass-border-hover transition-all duration-300"
          >
            <div>
              <h3 className="text-2xl font-bold text-primary mb-4">
                Contact Information
              </h3>
              <p className="text-secondary text-sm leading-relaxed mb-8">
                Feel free to reach out for project inquiries, freelance
                collaborations, or simply to discuss modern web technologies.
              </p>

              <div className="space-y-4">
                {/* Email */}
                <a
                  href="mailto:mdrifatalfaisal@gmail.com"
                  className="flex items-center gap-4 group p-3 rounded-2xl hover:bg-glass-subtle transition-all"
                >
                  <div className="w-12 h-12 rounded-2xl bg-badge-purple-bg border border-badge-purple-border flex items-center justify-center text-badge-purple-text group-hover:scale-105 transition-transform">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-muted font-semibold">
                      Email
                    </p>
                    <p className="text-primary group-hover:text-accent transition-colors font-medium text-sm sm:text-base">
                      mdrifatalfaisal@gmail.com
                    </p>
                  </div>
                </a>

                {/* Phone / WhatsApp */}
                <a
                  href="tel:+8801706824376"
                  className="flex items-center gap-4 group p-3 rounded-2xl hover:bg-glass-subtle transition-all"
                >
                  <div className="w-12 h-12 rounded-2xl bg-badge-blue-bg border border-badge-blue-border flex items-center justify-center text-badge-blue-text group-hover:scale-105 transition-transform">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-muted font-semibold">
                      Phone
                    </p>
                    <p className="text-primary group-hover:text-accent transition-colors font-medium text-sm sm:text-base">
                      +880 1706824376
                    </p>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/8801706824376"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group p-3 rounded-2xl hover:bg-glass-subtle transition-all"
                >
                  <div className="w-12 h-12 rounded-2xl bg-badge-emerald-bg border border-badge-emerald-border flex items-center justify-center text-badge-emerald-text group-hover:scale-105 transition-transform">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-muted font-semibold">
                      WhatsApp
                    </p>
                    <p className="text-primary group-hover:text-accent transition-colors font-medium text-sm sm:text-base">
                      +880 1706824376
                    </p>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-4 p-3">
                  <div className="w-12 h-12 rounded-2xl bg-badge-rose-bg border border-badge-rose-border flex items-center justify-center text-badge-rose-text">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-muted font-semibold">
                      Location
                    </p>
                    <p className="text-primary font-medium text-sm sm:text-base">
                      Dhaka, Bangladesh
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-divider">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-badge-emerald-text bg-badge-emerald-bg border border-badge-emerald-border px-3.5 py-1.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-badge-emerald-text animate-pulse" />
                Available for Freelance &amp; Contract Work
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
