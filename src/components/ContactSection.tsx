"use client";

import { useState } from "react";
import {
  Mail,
  Send,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import Reveal from "./motion/Reveal";
import MagneticButton from "./motion/MagneticButton";

export default function ContactSection() {
  const { socialLinks } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(socialLinks.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFormError("Harap lengkapi semua bidang.");
      return;
    }
    setFormError("");
    setFormSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => {
      setFormSubmitted(false);
    }, 6000);
  };

  const socialRows = [
    { label: "WhatsApp", url: socialLinks.whatsapp, handle: "+62 8xx-xxxx-xxxx" },
    { label: "Telegram", url: socialLinks.telegram, handle: "@alvinsatriaghaza" },
    { label: "GitHub", url: socialLinks.github, handle: "github.com/alvinghaza" },
    { label: "LinkedIn", url: socialLinks.linkedin, handle: "linkedin.com/in/alvinsatriaghaza" },
    { label: "Instagram", url: socialLinks.instagram, handle: "@alvinsatriaghaza" },
  ];

  return (
    <section
      id="contact"
      className="relative z-20 -mt-8 rounded-t-[36px] border-t border-border-dark bg-charcoal py-24 text-ivory shadow-2xl"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section Label */}
        <Reveal>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ivory-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" />
            <span>07 / Contact &amp; Inquiries</span>
          </div>
        </Reveal>

        {/* Giant Headline with Orange Serif-Italic Words */}
        <Reveal delay={0.1}>
          <h2 className="text-section-title font-headline font-bold text-ivory mt-3 mb-8 text-balance">
            Let&apos;s <span className="font-serif italic font-normal text-orange">build</span> something{" "}
            <span className="font-serif italic font-normal text-orange">reliable</span> together.
          </h2>
        </Reveal>

        {/* Large Email Pill with Copy-to-Clipboard */}
        <Reveal delay={0.15}>
          <div className="mb-14 flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center gap-3 rounded-full border border-border-dark bg-surface px-5 py-3 shadow-md">
              <Mail className="h-5 w-5 text-orange" />
              <span className="font-mono text-sm sm:text-base text-ivory font-medium">
                {socialLinks.email}
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="flex items-center gap-1.5 rounded-full bg-surface-raised px-3 py-1 font-mono text-xs text-ivory transition hover:border hover:border-orange hover:text-orange"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-orange" />
                    <span className="text-orange font-semibold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-ivory-muted" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </Reveal>

        {/* Content Split: Social Channels on Left + Working Form on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Social Channels List */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <h3 className="font-headline text-xl font-bold text-ivory">
                Direct Communication Channels
              </h3>
              <p className="font-body text-xs sm:text-sm text-ivory-muted leading-relaxed">
                Tersedia untuk peluang magang, proyek rekayasa sistem, atau diskusi seputar infrastruktur Linux dan cloud.
              </p>
            </div>

            <div className="flex flex-col divide-y divide-border-dark border-y border-border-dark">
              {socialRows.map((row) => (
                <a
                  key={row.label}
                  href={row.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-4 text-ivory transition-colors hover:text-orange"
                >
                  <div className="flex flex-col">
                    <span className="font-headline text-sm font-semibold group-hover:translate-x-1 transition-transform">
                      {row.label}
                    </span>
                    <span className="font-mono text-xs text-ivory-muted">
                      {row.handle}
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ivory-muted group-hover:text-orange group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              ))}
            </div>

            <div className="rounded-2xl border border-border-dark bg-surface p-4 font-mono text-[11px] text-ivory-muted">
              Lokasi Kerja: Padang, Indonesia (Terbuka untuk Onsite / Remote)
            </div>
          </div>

          {/* Right: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.25}>
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-5 rounded-3xl border border-border-dark bg-surface p-6 sm:p-8 shadow-xl"
              >
                <div className="flex flex-col gap-1 mb-2">
                  <h3 className="font-headline text-lg sm:text-xl font-bold text-ivory">
                    Kirim Pesan Langsung
                  </h3>
                  <span className="font-mono text-xs text-ivory-muted">
                    Formulir interaktif dengan validasi (demo mode)
                  </span>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-xs text-ivory">Nama Lengkap</span>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Nama Anda"
                    className="w-full rounded-xl border border-border-dark bg-charcoal px-4 py-3 font-body text-sm text-ivory placeholder:text-ivory-muted/40 focus:border-orange focus:outline-none transition-colors"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-xs text-ivory">Email Aktif</span>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email.anda@domain.com"
                    className="w-full rounded-xl border border-border-dark bg-charcoal px-4 py-3 font-body text-sm text-ivory placeholder:text-ivory-muted/40 focus:border-orange focus:outline-none transition-colors"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-xs text-ivory">Isi Pesan</span>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tuliskan pesan atau ajakan kolaborasi teknis..."
                    className="w-full rounded-xl border border-border-dark bg-charcoal px-4 py-3 font-body text-sm text-ivory placeholder:text-ivory-muted/40 focus:border-orange focus:outline-none transition-colors resize-none"
                  />
                </label>

                {formError && (
                  <p className="font-mono text-xs text-orange">{formError}</p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <MagneticButton>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-orange px-8 py-3.5 font-body text-sm font-semibold text-charcoal shadow-sm transition-all hover:opacity-95 hover:scale-[1.02] active:scale-[0.98] hover-glow cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </button>
                  </MagneticButton>

                  {formSubmitted && (
                    <div className="inline-flex items-center gap-2 font-mono text-xs text-orange bg-orange/10 px-3 py-1.5 rounded-full">
                      <Check className="h-3.5 w-3.5" />
                      <span>Pesan demo berhasil terkirim. Terima kasih!</span>
                    </div>
                  )}
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
