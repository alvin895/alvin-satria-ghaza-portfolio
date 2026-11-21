"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Send,
  MessageCircle,
  Share2,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function ContactSection() {
  const { socialLinks } = portfolioData;
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => {
      setFormSubmitted(false);
    }, 5000);
  };

  return (
    <section
      id="contact"
      className="border-t border-[#2E333B] bg-[#191C20] py-20 text-[#F7F8FA] lg:py-24"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 lg:grid-cols-12">
        {/* Left Column: Contact Channels */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-6 lg:col-span-5"
        >
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs uppercase tracking-widest text-[#4F8CFF]">
              07 / Contact
            </span>
            <h2 className="font-headline text-3xl font-bold tracking-tight text-[#F7F8FA] sm:text-4xl lg:text-5xl">
              Let&apos;s Connect
            </h2>
            <p className="font-body text-base text-[#9CA3AF] text-pretty">
              Terbuka untuk peluang magang, kolaborasi teknis, serta diskusi mendalam mengenai DevOps, cloud computing, dan infrastruktur sistem.
            </p>
          </div>

          {/* Social / Contact Grid */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            {/* WhatsApp */}
            <a
              href={socialLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-lg border border-[#2E333B] bg-[#21252B] px-4 py-3 text-sm font-medium transition hover:border-[#4F8CFF]"
            >
              <span>WhatsApp</span>
              <MessageCircle className="h-4 w-4 text-[#4F8CFF]" />
            </a>

            {/* Email */}
            <a
              href={socialLinks.email}
              className="flex items-center justify-between rounded-lg border border-[#2E333B] bg-[#21252B] px-4 py-3 text-sm font-medium transition hover:border-[#4F8CFF]"
            >
              <span>Email</span>
              <Mail className="h-4 w-4 text-[#4F8CFF]" />
            </a>

            {/* Telegram */}
            <a
              href={socialLinks.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-lg border border-[#2E333B] bg-[#21252B] px-4 py-3 text-sm font-medium transition hover:border-[#4F8CFF]"
            >
              <span>Telegram</span>
              <Send className="h-4 w-4 text-[#4F8CFF]" />
            </a>

            {/* GitHub */}
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-lg border border-[#2E333B] bg-[#21252B] px-4 py-3 text-sm font-medium transition hover:border-[#4F8CFF]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4 text-[#4F8CFF]" />
            </a>

            {/* LinkedIn */}
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-lg border border-[#2E333B] bg-[#21252B] px-4 py-3 text-sm font-medium transition hover:border-[#4F8CFF]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4 text-[#4F8CFF]" />
            </a>

            {/* Instagram */}
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-lg border border-[#2E333B] bg-[#21252B] px-4 py-3 text-sm font-medium transition hover:border-[#4F8CFF]"
            >
              <span>Instagram</span>
              <Share2 className="h-4 w-4 text-[#4F8CFF]" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7"
        >
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 rounded-xl border border-[#2E333B] bg-[#21252B] p-6 lg:p-8"
          >
            <label className="flex flex-col gap-2">
              <span className="font-body text-xs font-medium text-[#F7F8FA]">
                Name
              </span>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Nama lengkap Anda"
                className="w-full rounded-lg border border-[#2E333B] bg-[#191C20] px-4 py-3 font-body text-sm text-[#F7F8FA] placeholder:text-[#9CA3AF] focus:border-[#4F8CFF] focus:outline-none focus:ring-1 focus:ring-[#4F8CFF] transition-colors"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-body text-xs font-medium text-[#F7F8FA]">
                Email
              </span>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="email.anda@domain.com"
                className="w-full rounded-lg border border-[#2E333B] bg-[#191C20] px-4 py-3 font-body text-sm text-[#F7F8FA] placeholder:text-[#9CA3AF] focus:border-[#4F8CFF] focus:outline-none focus:ring-1 focus:ring-[#4F8CFF] transition-colors"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-body text-xs font-medium text-[#F7F8FA]">
                Message
              </span>
              <textarea
                rows={4}
                required
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Tuliskan pesan, penawaran magang, atau ajakan diskusi..."
                className="w-full rounded-lg border border-[#2E333B] bg-[#191C20] px-4 py-3 font-body text-sm text-[#F7F8FA] placeholder:text-[#9CA3AF] focus:border-[#4F8CFF] focus:outline-none focus:ring-1 focus:ring-[#4F8CFF] transition-colors resize-none"
              />
            </label>

            <div className="flex items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded bg-[#4F8CFF] px-6 py-3 font-body text-sm font-semibold text-[#191C20] transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F8CFF]"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>

              {formSubmitted && (
                <div className="flex items-center gap-2 font-mono text-xs text-[#4F8CFF]">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Pesan berhasil disiapkan. Terima kasih!</span>
                </div>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
