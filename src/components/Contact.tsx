"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RotateCcw,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus("error");
      setErrorMessage("Please fill in all fields before sending.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      // Real AJAX submission to FormSubmit endpoint directed to Md. Rifat Al Faisal
      const response = await fetch("https://formsubmit.co/ajax/mdrifatalfaisal@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New Portfolio Inquiry from ${formData.name}`,
          _template: "table",
        }),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        throw new Error("Submission could not be completed via network.");
      }
    } catch {
      // If network fails (e.g. ad-blocker or offline), provide direct mailto fallback
      setStatus("error");
      setErrorMessage("Network submission blocked or unavailable. You can launch your mail app or WhatsApp directly below.");
    }
  };

  const handleReset = () => {
    setStatus("idle");
    setErrorMessage("");
  };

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
            Have a project in mind, need freelance engineering, or just want to chat tech? Send a message directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Functional Contact Form Card */}
          <div className="bg-white/70 backdrop-blur-2xl border border-black/[0.06] rounded-3xl p-8 shadow-[0_10px_35px_rgba(0,0,0,0.03)] hover:shadow-[0_15px_45px_rgba(0,0,0,0.06)] transition-all duration-300 flex flex-col justify-between">
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 px-4 text-center flex flex-col items-center justify-center h-full"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 flex items-center justify-center mb-5 shadow-xs">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-2">
                  Message Delivered!
                </h3>
                <p className="text-secondary text-sm max-w-md leading-relaxed mb-8 font-normal">
                  Thank you for reaching out. Your message has been sent directly to{" "}
                  <strong className="text-primary font-semibold">mdrifatalfaisal@gmail.com</strong>. I will get back to you shortly!
                </p>

                <button
                  type="button"
                  onClick={handleReset}
                  className="relative overflow-hidden group inline-flex items-center gap-2 bg-primary text-inverted hover:bg-black font-semibold text-sm px-7 py-3 rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.12)] hover:shadow-[0_8px_20px_rgba(0,113,227,0.2)] hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 cursor-pointer"
                >
                  <RotateCcw size={15} />
                  <span>Send Another Message</span>
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col justify-between h-full">
                <div>
                  <div className="mb-5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted mb-2 block">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your Name"
                      className="w-full bg-white/80 border border-black/[0.08] rounded-2xl px-4 py-3.5 text-primary placeholder:text-muted focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all text-sm font-medium"
                    />
                  </div>

                  <div className="mb-5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted mb-2 block">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your.email@example.com"
                      className="w-full bg-white/80 border border-black/[0.08] rounded-2xl px-4 py-3.5 text-primary placeholder:text-muted focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all text-sm font-medium"
                    />
                  </div>

                  <div className="mb-6">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted mb-2 block">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell me about your project or say hello..."
                      className="w-full bg-white/80 border border-black/[0.08] rounded-2xl px-4 py-3.5 text-primary placeholder:text-muted focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all text-sm font-medium resize-none"
                    />
                  </div>

                  {status === "error" && (
                    <div className="mb-5 p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-700 text-xs flex items-start gap-2.5">
                      <AlertCircle size={16} className="flex-shrink-0 mt-0.5 text-rose-600" />
                      <div>
                        <p className="font-semibold mb-1">{errorMessage}</p>
                        <div className="flex flex-wrap gap-2 mt-2">
                          <a
                            href={`mailto:mdrifatalfaisal@gmail.com?subject=Portfolio%20Inquiry%20from%20${encodeURIComponent(formData.name || "Client")}&body=${encodeURIComponent(formData.message || "")}`}
                            className="inline-flex items-center gap-1 font-bold underline hover:text-rose-900"
                          >
                            Open in Email App →
                          </a>
                          <span className="text-muted">·</span>
                          <a
                            href={`https://wa.me/8801706824376?text=${encodeURIComponent(`Hi Md. Rifat, I am ${formData.name || "reaching out"}. ${formData.message || ""}`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-bold underline hover:text-rose-900"
                          >
                            Send on WhatsApp →
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="relative overflow-hidden group w-full bg-primary text-inverted hover:bg-black font-semibold py-4 rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.12)] hover:shadow-[0_10px_28px_rgba(0,113,227,0.25)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-sm disabled:opacity-70 disabled:pointer-events-none"
                >
                  <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-out pointer-events-none" />
                  {status === "submitting" ? (
                    <>
                      <Loader2 size={16} className="animate-spin text-inverted" />
                      <span className="relative z-10">Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} className="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      <span className="relative z-10">Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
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
                  className="flex items-center gap-4 group p-3.5 rounded-2xl bg-white/60 hover:bg-white border border-black/[0.05] hover:border-accent/40 shadow-xs hover:shadow-[0_4px_16px_rgba(0,113,227,0.12)] hover:-translate-y-0.5 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200"
                >
                  <div className="w-11 h-11 rounded-xl bg-badge-blue-bg text-badge-blue-text border border-badge-blue-border flex items-center justify-center flex-shrink-0 shadow-xs group-hover:scale-110 transition-transform">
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
                  className="flex items-center gap-4 group p-3.5 rounded-2xl bg-white/60 hover:bg-white border border-black/[0.05] hover:border-accent/40 shadow-xs hover:shadow-[0_4px_16px_rgba(16,185,129,0.12)] hover:-translate-y-0.5 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200"
                >
                  <div className="w-11 h-11 rounded-xl bg-badge-emerald-bg text-badge-emerald-text border border-badge-emerald-border flex items-center justify-center flex-shrink-0 shadow-xs group-hover:scale-110 transition-transform">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-muted font-semibold">
                      Phone
                    </p>
                    <p className="text-primary font-semibold text-sm sm:text-base group-hover:text-emerald-600 transition-colors">
                      +880 1706824376
                    </p>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/8801706824376?text=Hi%20Md.%20Rifat%2C%20I%20would%20like%20to%20connect%20with%20you%20regarding%20a%20project!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group p-3.5 rounded-2xl bg-white/60 hover:bg-white border border-black/[0.05] hover:border-accent/40 shadow-xs hover:shadow-[0_4px_16px_rgba(16,185,129,0.12)] hover:-translate-y-0.5 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200"
                >
                  <div className="w-11 h-11 rounded-xl bg-badge-emerald-bg text-badge-emerald-text border border-badge-emerald-border flex items-center justify-center flex-shrink-0 shadow-xs group-hover:scale-110 transition-transform">
                    <MessageCircle size={18} />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-muted font-semibold">
                      WhatsApp (Direct Chat)
                    </p>
                    <p className="text-primary font-semibold text-sm sm:text-base group-hover:text-emerald-600 transition-colors">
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
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-accent bg-accent-subtle border border-accent-border px-4 py-2 rounded-full shadow-xs">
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
