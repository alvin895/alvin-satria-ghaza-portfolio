"use client";

import { useState, type ReactNode } from "react";
import emailjs, { EmailJSResponseStatus } from "@emailjs/browser";
import {
  Mail,
  Send,
  Copy,
  Check,
  ArrowUpRight,
  GitBranch,
  MessageCircle,
  MapPin,
  GraduationCap,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import Reveal from "./motion/Reveal";
import MagneticButton from "./motion/MagneticButton";
import { useLanguage } from "@/i18n/LanguageProvider";

const CONTACT_EMAIL = "alvinsatriaghaza@gmail.com";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "";
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "";
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "";
const EMAILJS_CONFIG_READY = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY,
);

type FormField = "name" | "email" | "subject" | "message";

function describeEmailJSError(error: unknown): string {
  const status =
    error instanceof EmailJSResponseStatus
      ? error.status
      : typeof (error as { status?: unknown })?.status === "number"
        ? (error as { status: number }).status
        : 0;
  const text =
    error instanceof EmailJSResponseStatus
      ? error.text
      : typeof (error as { text?: unknown })?.text === "string"
        ? (error as { text: string }).text
        : "Network Error";

  console.error("[Contact] EmailJS send failed", {
    status,
    text: text.slice(0, 200),
    serviceId: EMAILJS_SERVICE_ID,
    templateId: EMAILJS_TEMPLATE_ID,
  });

  if (status === 429) return "Too many attempts. Please wait a moment and try again.";
  if (status === 403) return "This domain is not authorized in EmailJS.";
  if (status === 400) return "EmailJS rejected the request. Check the Template ID and template variables.";
  if (status === 404) return "EmailJS service or template was not found.";
  if (status === 0) return "Network error while contacting EmailJS.";
  return "EmailJS rejected the request.";
}

interface ContactLinkProps {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  action?: ReactNode;
}

function ContactLink({ icon, label, value, href, external, action }: ContactLinkProps) {
  const content = (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E5484D]/20 bg-[#E5484D]/10 text-[#E5484D] transition-all duration-300 group-hover:border-[#E5484D]/50 group-hover:bg-[#E5484D]/20">
        {icon}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="font-mono text-[10px] uppercase tracking-widest text-ivory-muted">
          {label}
        </span>
        <span className="break-all font-body text-sm text-ivory sm:text-base">
          {value}
        </span>
      </span>
      {action}
      {href ? (
        <ArrowUpRight className="h-4 w-4 shrink-0 text-ivory-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#E5484D]" />
      ) : null}
    </>
  );

  const className =
    "group flex items-center gap-3 rounded-2xl border border-border-dark bg-surface/60 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E5484D]/50 hover:shadow-[0_10px_30px_rgba(229,72,77,0.10)]";

  if (!href) return <div className={className}>{content}</div>;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    );
  }
  return (
    <a href={href} className={className}>
      {content}
    </a>
  );
}

export default function ContactSection() {
  const { socialLinks } = portfolioData;
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [formError, setFormError] = useState<"" | "missing" | "email">("");
  const [isSending, setIsSending] = useState(false);
  const [sendStatus, setSendStatus] = useState<"" | "success" | "failed" | "notConfigured">("");
  const [sendDiagnostic, setSendDiagnostic] = useState("");

  const emailValid = EMAIL_PATTERN.test(formData.email.trim());
  const isFormValid = Boolean(
    formData.name.trim() && emailValid && formData.subject.trim() && formData.message.trim(),
  );

  const handleCopyEmail = () => {
    if (!navigator.clipboard?.writeText) return;
    void navigator.clipboard.writeText(CONTACT_EMAIL).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    });
  };

  const updateField = (field: FormField, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }));
    setFormError("");
    setSendStatus("");
    setSendDiagnostic("");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSending) return;

    if (!formData.name.trim() || !formData.subject.trim() || !formData.message.trim()) {
      setFormError("missing");
      return;
    }
    if (!emailValid) {
      setFormError("email");
      return;
    }

    setFormError("");
    setSendStatus("");
    setSendDiagnostic("");

    if (!EMAILJS_CONFIG_READY) {
      setSendStatus("notConfigured");
      return;
    }

    setIsSending(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          title: formData.subject.trim(),
          message: formData.message.trim(),
        },
        {
          publicKey: EMAILJS_PUBLIC_KEY,
          limitRate: { id: "portfolio-contact", throttle: 5000 },
        },
      );
      setFormData({ name: "", email: "", subject: "", message: "" });
      setSendStatus("success");
    } catch (error) {
      setSendDiagnostic(describeEmailJSError(error));
      setSendStatus("failed");
    } finally {
      setIsSending(false);
    }
  };

  const emailCopyAction = (
    <button
      type="button"
      onClick={handleCopyEmail}
      aria-label={`${t.contact.copy} ${CONTACT_EMAIL}`}
      className="flex shrink-0 items-center gap-1.5 rounded-full bg-surface-raised px-3 py-1 font-mono text-[10px] text-ivory transition-all duration-300 hover:border hover:border-[#E5484D]/50 hover:text-[#E5484D]"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-[#E5484D]" /> : <Copy className="h-3.5 w-3.5" />}
      <span>{copied ? t.contact.copied : t.contact.copy}</span>
    </button>
  );

  return (
    <section
      id="contact"
      className="relative z-20 scroll-mt-16 bg-charcoal pt-20 pb-24 text-ivory"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section Label */}
        <Reveal>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ivory-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" />
            <span>{t.contact.label}</span>
          </div>
        </Reveal>

        {/* Giant Headline with Orange Serif-Italic Words */}
        <Reveal delay={0.1}>
          <h2 className="text-section-title font-headline font-bold text-ivory mt-3 mb-8 text-balance">
            {t.contact.title}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Contact Information */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <Reveal>
              <div className="flex flex-col gap-2">
                <h3 className="font-headline text-xl font-bold text-ivory">
                  {t.contact.direct}
                </h3>
                <p className="font-body text-xs leading-relaxed text-ivory-muted sm:text-sm">
                  {t.contact.intro}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="flex flex-col gap-2.5">
              <ContactLink
                icon={<Mail className="h-5 w-5" />}
                label={t.contact.email}
                value={CONTACT_EMAIL}
                href={`mailto:${CONTACT_EMAIL}`}
                action={emailCopyAction}
              />
              <ContactLink
                icon={<MessageCircle className="h-5 w-5" />}
                label={t.contact.whatsappLabel}
                value={socialLinks.whatsappDisplay}
                href={socialLinks.whatsapp}
                external
              />
              <ContactLink
                icon={<GitBranch className="h-5 w-5" />}
                label={t.contact.githubLabel}
                value="github.com/alvin895"
                href={socialLinks.github}
                external
              />
              <ContactLink
                icon={<MapPin className="h-5 w-5" />}
                label={t.contact.locationLabel}
                value={t.contact.location}
              />
            </Reveal>

            <Reveal delay={0.16}>
              <div className="flex items-start gap-3 rounded-2xl border border-[#E5484D]/20 bg-[#E5484D]/[0.06] p-3.5">
                <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-[#E5484D]" />
                <p className="font-body text-xs leading-relaxed text-ivory-muted sm:text-sm">
                  {t.contact.studentContext}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right: Send a Message */}
          <div className="lg:col-span-7">
            <Reveal delay={0.25} scale>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-3.5 rounded-3xl border border-border-dark bg-surface p-5 shadow-xl sm:p-6"
              >
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-base font-bold text-ivory sm:text-lg">
                    {t.contact.form}
                  </h3>
                  <span className="font-mono text-xs text-ivory-muted">
                    {t.contact.demo}
                  </span>
                </div>

                <label className="flex flex-col gap-1">
                  <span className="font-mono text-xs text-ivory">{t.contact.name}</span>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(event) => updateField("name", event.target.value)}
                    placeholder={t.contact.namePlaceholder}
                    className="w-full rounded-xl border border-border-dark bg-charcoal px-4 py-2.5 font-body text-sm text-ivory placeholder:text-ivory-muted/40 transition-colors focus:border-[#E5484D] focus:outline-none focus:ring-2 focus:ring-[#E5484D]/30"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-mono text-xs text-ivory">{t.contact.email}</span>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(event) => updateField("email", event.target.value)}
                    placeholder={t.contact.emailPlaceholderInput}
                    aria-invalid={formError === "email"}
                    className="w-full rounded-xl border border-border-dark bg-charcoal px-4 py-2.5 font-body text-sm text-ivory placeholder:text-ivory-muted/40 transition-colors focus:border-[#E5484D] focus:outline-none focus:ring-2 focus:ring-[#E5484D]/30"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-mono text-xs text-ivory">{t.contact.subject}</span>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(event) => updateField("subject", event.target.value)}
                    placeholder={t.contact.subjectPlaceholder}
                    className="w-full rounded-xl border border-border-dark bg-charcoal px-4 py-2.5 font-body text-sm text-ivory placeholder:text-ivory-muted/40 transition-colors focus:border-[#E5484D] focus:outline-none focus:ring-2 focus:ring-[#E5484D]/30"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-mono text-xs text-ivory">{t.contact.message}</span>
                  <textarea
                    rows={3}
                    required
                    value={formData.message}
                    onChange={(event) => updateField("message", event.target.value)}
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full resize-none rounded-xl border border-border-dark bg-charcoal px-4 py-2.5 font-body text-sm text-ivory placeholder:text-ivory-muted/40 transition-colors focus:border-[#E5484D] focus:outline-none focus:ring-2 focus:ring-[#E5484D]/30"
                  />
                </label>

                {formError && (
                  <p role="alert" className="font-mono text-xs text-orange">
                    {formError === "missing" ? t.contact.error : t.contact.emailInvalid}
                  </p>
                )}

                <div className="flex flex-col gap-2 pt-1">
                  <div className="flex flex-wrap items-center gap-4">
                    <MagneticButton>
                      <button
                        type="submit"
                        disabled={!isFormValid || isSending}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E5484D] px-7 py-3 font-body text-sm font-semibold text-[#101216] shadow-[0_4px_20px_rgba(229,72,77,0.25)] transition-all duration-300 hover:bg-[#FF6B73] hover:shadow-[0_8px_32px_rgba(229,72,77,0.42)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
                      >
                        <Send className="h-4 w-4" />
                        <span>{isSending ? t.contact.sending : t.contact.send}</span>
                      </button>
                    </MagneticButton>

                    {sendStatus === "success" && (
                      <div
                        role="status"
                        className="inline-flex items-center gap-2 rounded-full bg-[#E5484D]/10 px-3 py-1.5 font-mono text-xs text-[#E5484D]"
                      >
                        <Check className="h-3.5 w-3.5" />
                        <span>{t.contact.submitted}</span>
                      </div>
                    )}

                    {sendStatus === "failed" && (
                      <div className="flex flex-col gap-1">
                        <p role="alert" className="font-mono text-xs text-orange">
                          {t.contact.failed} {t.contact.tryAgain}
                        </p>
                        {sendDiagnostic && (
                          <p className="font-mono text-[11px] leading-relaxed text-ivory-muted">
                            {sendDiagnostic}
                          </p>
                        )}
                      </div>
                    )}

                    {sendStatus === "notConfigured" && (
                      <p role="alert" className="font-mono text-xs text-orange">
                        {t.contact.notConfigured}
                      </p>
                    )}
                  </div>

                  <p className="font-mono text-[11px] leading-relaxed text-ivory-muted">
                    {t.contact.mailtoNote}
                  </p>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
