import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  Phone,
  Linkedin,
  Github,
  ArrowUpRight,
  FileText,
  Copy,
  Check,
  Loader2,
  MessageCircle,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { profile } from "../data/profile";

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT;

const socials = [
  { label: "GitHub", href: profile.githubUrl, icon: Github },
  { label: "LinkedIn", href: profile.linkedinUrl, icon: Linkedin },
];

const ContactV2 = () => {
  const { isId, language } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [statusMessage, setStatusMessage] = useState("");
  const [statusKind, setStatusKind] = useState("idle");
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [lastSubmission, setLastSubmission] = useState(null);

  const copy = isId
    ? {
        eyebrow: "06. / HUBUNGI SAYA",
        titleA: "Punya ide? ",
        titleB: "Mari kita bangun.",
        intro:
          "Saya terbuka untuk project freelance, kolaborasi, dan peluang kerja terkait web development, produk digital, dan workflow berbasis teknologi.",
        email: "Email Saya",
        copyEmail: "Salin Email",
        copied: "Email Tersalin",
        location: "Lokasi",
        resume: "Lihat Resume",
        online: "Temukan saya online",
        messageLabel: "KIRIM PESAN",
        messageTitle: "Ceritakan apa yang ingin Anda bangun.",
        nameLabel: "Nama Lengkap",
        namePlaceholder: "Contoh: Budi Santoso",
        emailLabel: "Alamat Email",
        emailPlaceholder: "nama@perusahaan.com",
        messageFieldLabel: "Detail Pesan atau Project",
        messagePlaceholder: "Ceritakan singkat tentang project, kebutuhan, atau peluang kerja...",
        send: FORMSPREE_ENDPOINT ? "Kirim Pesan" : "Buka Draft Email",
        sending: "Mengirim...",
        note: FORMSPREE_ENDPOINT
          ? "Pesan dikirim langsung melalui endpoint form yang aman."
          : "Form ini membuka aplikasi email Anda dengan pesan yang sudah terisi, atau Anda bisa langsung mengirim lewat WhatsApp / menyalin pesan.",
        altHint: "Tidak punya aplikasi email? Kirim langsung lewat WhatsApp",
        sentSuccess: "Terima kasih! Pesan Anda berhasil dikirim dan akan segera saya balas.",
        sentError:
          "Pesan gagal dikirim otomatis. Silakan gunakan tombol WhatsApp atau salin pesan di bawah.",
        draftOpened:
          "Draft email telah disiapkan. Jika aplikasi email tidak terbuka otomatis, kirim lewat WhatsApp atau salin pesan di bawah.",
        sendWa: "Kirim lewat WhatsApp",
        copyFullMessage: "Salin Pesan Lengkap",
        messageCopied: "Pesan Tersalin",
      }
    : {
        eyebrow: "06. / GET IN TOUCH",
        titleA: "Have an idea? ",
        titleB: "Let's build it.",
        intro:
          "I'm open to freelance projects, collaboration, and job opportunities related to web development, digital products, and technology-driven workflows.",
        email: "Email Me",
        copyEmail: "Copy Email",
        copied: "Email Copied",
        location: "Location",
        resume: "View Resume",
        online: "Find me online",
        messageLabel: "SEND A MESSAGE",
        messageTitle: "Tell me what you want to build.",
        nameLabel: "Full Name",
        namePlaceholder: "e.g., Alex Pratama",
        emailLabel: "Email Address",
        emailPlaceholder: "you@company.com",
        messageFieldLabel: "Project or Opportunity Details",
        messagePlaceholder: "Share a brief overview of the project, goal, or role...",
        send: FORMSPREE_ENDPOINT ? "Send Message" : "Open Email Draft",
        sending: "Sending...",
        note: FORMSPREE_ENDPOINT
          ? "Your message is submitted directly through a secure form endpoint."
          : "This form opens your email client with the message pre-filled, or you can send via WhatsApp / copy the message.",
        altHint: "No email app? Message directly on WhatsApp",
        sentSuccess: "Thank you! Your message has been sent and I will reply soon.",
        sentError:
          "Could not send automatically. Please use WhatsApp or copy the message below.",
        draftOpened:
          "Email draft prepared. If your mail app did not open automatically, send via WhatsApp or copy the message below.",
        sendWa: "Send via WhatsApp",
        copyFullMessage: "Copy Full Message",
        messageCopied: "Message Copied",
      };

  const buildFormattedMessage = (data) =>
    `${isId ? "Halo Gilar, saya" : "Hi Gilar, I'm"} ${data.name} (${data.email}).\n\n${data.message}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setStatusKind("info");
      setStatusMessage(profile.email);
    }
  };

  const handleCopyFullMessage = async () => {
    if (!lastSubmission) return;
    const text = `To: ${profile.email}\n\n${buildFormattedMessage(lastSubmission)}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      setStatusKind("info");
      setStatusMessage(profile.email);
    }
  };

  const submit = async (event) => {
    event.preventDefault();
    const submission = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };
    setLastSubmission(submission);

    if (FORMSPREE_ENDPOINT) {
      setSubmitting(true);
      setStatusMessage("");
      setStatusKind("idle");

      try {
        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(submission),
        });

        if (!response.ok) {
          throw new Error(`Form submit failed: ${response.status}`);
        }

        setForm({ name: "", email: "", message: "" });
        setStatusKind("success");
        setStatusMessage(copy.sentSuccess);
      } catch {
        setStatusKind("error");
        setStatusMessage(copy.sentError);
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const subject = encodeURIComponent(
      `${isId ? "Pesan dari portfolio" : "Portfolio inquiry"}: ${submission.name}`,
    );
    const body = encodeURIComponent(
      `${submission.message}\n\n${isId ? "Dari" : "From"}: ${submission.name}\nEmail: ${submission.email}`,
    );
    setStatusKind("draft");
    setStatusMessage(copy.draftOpened);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const whatsappDraftUrl = lastSubmission
    ? `${profile.whatsappUrl}?text=${encodeURIComponent(buildFormattedMessage(lastSubmission))}`
    : profile.whatsappUrl;

  return (
    <section
      className="py-20 md:py-24 px-4 sm:px-6 bg-brand-black relative overflow-hidden scroll-mt-24"
      id="contact"
    >
      <div className="absolute inset-0 z-0 w-full h-full pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8FABD4_1px,transparent_1px),linear-gradient(to_bottom,#8FABD4_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-[0.14]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 md:mb-16 text-center md:text-left"
        >
          <span className="text-brand-blue-light font-mono mb-2 block tracking-wider text-sm md:text-base">
            {copy.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-cream leading-tight">
            {copy.titleA}
            <span className="text-brand-blue-light">{copy.titleB}</span>
          </h2>
          <p className="text-slate-300 mt-4 max-w-2xl leading-relaxed text-sm sm:text-base mx-auto md:mx-0">
            {copy.intro}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="space-y-4 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-4 group min-w-0 flex-1"
                >
                  <div className="w-12 h-12 shrink-0 bg-white/10 rounded-full flex items-center justify-center text-brand-blue-light">
                    <Mail size={20} aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-slate-400 uppercase tracking-wider">{copy.email}</p>
                    <p className="text-brand-cream font-medium truncate group-hover:text-brand-blue-light transition-colors">
                      {profile.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-black/50 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 hover:text-white transition-colors shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={14} className="text-emerald-400" aria-hidden="true" />
                      <span>{copy.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>{copy.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group rounded-2xl border border-white/10 bg-white/[0.04] p-4 hover:bg-white/[0.07] hover:border-brand-blue-light/40 transition-all"
              >
                <div className="w-12 h-12 shrink-0 bg-white/10 rounded-full flex items-center justify-center text-brand-blue-light">
                  <Phone size={20} aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-400 uppercase tracking-wider">WhatsApp</p>
                  <p className="text-brand-cream font-medium">{profile.phoneDisplay}</p>
                </div>
                <ArrowUpRight size={18} className="text-slate-400 group-hover:text-white" aria-hidden="true" />
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <div className="w-12 h-12 shrink-0 bg-white/10 rounded-full flex items-center justify-center text-brand-blue-light">
                  <MapPin size={20} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider">{copy.location}</p>
                  <p className="text-brand-cream font-medium">{profile.location.full[language]}</p>
                </div>
              </div>
            </div>

            <Link
              to="/resume"
              className="w-full min-h-[48px] mb-8 inline-flex items-center justify-center gap-2 rounded-2xl border border-brand-blue-light/30 bg-brand-blue-dark/15 px-5 py-4 text-brand-blue-light font-semibold hover:bg-brand-blue-dark/25 hover:border-brand-blue-light/50 transition-all"
            >
              <FileText size={18} aria-hidden="true" /> {copy.resume}
            </Link>

            <div className="border-t border-white/10 pt-6">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400 mb-4">
                {copy.online}
              </p>

              <div className="flex flex-wrap gap-3">
                {socials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 bg-white/[0.05] text-slate-200 hover:text-white hover:border-brand-blue-light/40 transition-all"
                    >
                      <Icon size={17} aria-hidden="true" /> {social.label}
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/[0.04] border border-white/10 p-5 sm:p-6 md:p-8 rounded-3xl"
          >
            <div className="mb-6">
              <p className="text-sm font-mono text-brand-blue-light mb-2">{copy.messageLabel}</p>
              <h3 id="contact-form-heading" className="text-2xl font-bold text-brand-cream">
                {copy.messageTitle}
              </h3>
            </div>

            <form
              onSubmit={submit}
              aria-labelledby="contact-form-heading"
              className="space-y-5"
            >
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-name"
                  className="text-xs sm:text-sm font-medium text-brand-cream"
                >
                  {copy.nameLabel} <span aria-hidden="true" className="text-brand-blue-light">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm((current) => ({ ...current, name: e.target.value }))}
                  placeholder={copy.namePlaceholder}
                  className="w-full min-h-[48px] bg-[#050505] border border-white/15 rounded-xl px-4 py-3.5 text-brand-cream placeholder:text-slate-500 focus:border-brand-blue-light transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-email"
                  className="text-xs sm:text-sm font-medium text-brand-cream"
                >
                  {copy.emailLabel} <span aria-hidden="true" className="text-brand-blue-light">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  value={form.email}
                  onChange={(e) => setForm((current) => ({ ...current, email: e.target.value }))}
                  placeholder={copy.emailPlaceholder}
                  className="w-full min-h-[48px] bg-[#050505] border border-white/15 rounded-xl px-4 py-3.5 text-brand-cream placeholder:text-slate-500 focus:border-brand-blue-light transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-xs sm:text-sm font-medium text-brand-cream"
                >
                  {copy.messageFieldLabel}{" "}
                  <span aria-hidden="true" className="text-brand-blue-light">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm((current) => ({ ...current, message: e.target.value }))}
                  placeholder={copy.messagePlaceholder}
                  className="w-full bg-[#050505] border border-white/15 rounded-xl px-4 py-3.5 text-brand-cream placeholder:text-slate-500 focus:border-brand-blue-light transition-colors resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[48px] bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 active:scale-[0.99] text-white font-semibold py-3.5 px-6 rounded-xl transition-all flex items-center justify-center gap-2 group"
              >
                {submitting ? (
                  <>
                    <Loader2 size={17} aria-hidden="true" className="animate-spin" />
                    <span>{copy.sending}</span>
                  </>
                ) : (
                  <>
                    <span>{copy.send}</span>
                    <Send
                      size={17}
                      aria-hidden="true"
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </>
                )}
              </button>

              {statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl border px-4 py-3 text-xs leading-relaxed space-y-3 ${
                    statusKind === "error"
                      ? "text-amber-200 bg-amber-950/40 border-amber-400/30"
                      : "text-emerald-200 bg-emerald-950/50 border-emerald-400/25"
                  }`}
                >
                  <p>{statusMessage}</p>

                  {lastSubmission && (statusKind === "draft" || statusKind === "error") && (
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={whatsappDraftUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-white transition-colors"
                      >
                        <MessageCircle size={14} aria-hidden="true" />
                        <span>{copy.sendWa}</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyFullMessage}
                        className="min-h-[40px] inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-black/50 hover:bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors"
                      >
                        {copiedMessage ? (
                          <>
                            <Check size={14} className="text-emerald-400" aria-hidden="true" />
                            <span>{copy.messageCopied}</span>
                          </>
                        ) : (
                          <>
                            <Copy size={14} aria-hidden="true" />
                            <span>{copy.copyFullMessage}</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="space-y-2 text-center">
                <p className="text-xs text-slate-400 leading-relaxed">{copy.note}</p>
                {!FORMSPREE_ENDPOINT && (
                  <a
                    href={profile.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-blue-light hover:text-white transition-colors"
                  >
                    <MessageCircle size={13} aria-hidden="true" />
                    <span>{copy.altHint}</span>
                  </a>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactV2;
