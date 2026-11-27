import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { profileData } from '../../data/profile';
import { SectionHeader } from '../layout/SectionHeader';
import { MotionReveal } from '../ui/MotionReveal';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAILJS_SERVICE = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
const EMAILJS_TEMPLATE = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
const EMAILJS_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'fallback' | 'error';
    text: string;
  } | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const hasEmailJsConfig = Boolean(
    EMAILJS_SERVICE && EMAILJS_TEMPLATE && EMAILJS_KEY
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts; direct links remain active.
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!subject.trim()) next.subject = 'Please enter a subject.';
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);
    setStatusMessage(null);

    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);

    if (hasEmailJsConfig) {
      try {
        const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: EMAILJS_SERVICE,
            template_id: EMAILJS_TEMPLATE,
            user_id: EMAILJS_KEY,
            template_params: {
              from_name: name.trim(),
              from_email: email.trim(),
              subject: subject.trim(),
              message: message.trim(),
              to_email: profileData.email,
            },
          }),
        });

        if (!res.ok) {
          throw new Error('Email service returned an error.');
        }

        setStatusMessage({
          type: 'success',
          text: 'Your message was sent successfully via EmailJS. Thank you for reaching out!',
        });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } catch {
        setStatusMessage({
          type: 'error',
          text: 'Unable to reach the email service right now. Please use the direct email link or copy button on the left.',
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Honest mailto fallback when EmailJS env credentials are not configured
    const mailtoBody = `Hi Jithamanyu,\n\nFrom: ${name.trim()} (${email.trim()})\n\n${message.trim()}`;
    const mailtoHref = `mailto:${profileData.email}?subject=${encodeURIComponent(
      subject.trim()
    )}&body=${encodeURIComponent(mailtoBody)}`;

    window.location.href = mailtoHref;
    setSubmitting(false);
    setStatusMessage({
      type: 'fallback',
      text: 'EmailJS credentials are not configured on this build, so your default email app has been opened via a mailto fallback with your subject and message prefilled.',
    });
  };

  return (
    <section id="contact" className="py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <MotionReveal>
          <SectionHeader
            index="09"
            label="Contact"
            title="Interactive communication & direct outreach."
            description="Reach out for software engineering internships, entry-level opportunities, or technical collaborations."
          />
        </MotionReveal>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: High-Contrast Channel Card & Direct Links */}
          <MotionReveal className="space-y-5 lg:col-span-5" delay={0.05}>
            <div className="relative flex h-56 flex-col items-center justify-center overflow-hidden rounded-3xl border border-black bg-black p-6 [perspective:900px] dark:border-[#F0B31C]/35 dark:bg-[#141410]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-40 w-40 rounded-full bg-[#F0B31C]/18 blur-3xl"
              />

              <svg
                aria-hidden="true"
                viewBox="0 0 360 160"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
              >
                <circle cx="52" cy="40" r="4" fill="#F0B31C" />
                <circle cx="305" cy="44" r="4" fill="#C8920A" />
                <circle cx="64" cy="128" r="3.5" fill="#FEF6DD" />
                <circle cx="298" cy="125" r="4" fill="#F0B31C" />
                <line x1="52" y1="40" x2="180" y2="80" stroke="#F0B31C" strokeWidth="1.2" strokeDasharray="4 4" />
                <line x1="305" y1="44" x2="180" y2="80" stroke="#C8920A" strokeWidth="1.2" strokeDasharray="4 4" />
                <line x1="64" y1="128" x2="180" y2="80" stroke="#C8920A" strokeWidth="1.2" strokeDasharray="4 4" />
                <line x1="298" y1="125" x2="180" y2="80" stroke="#F0B31C" strokeWidth="1.2" strokeDasharray="4 4" />
              </svg>

              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [-5, 5, -5], rotateY: [-6, 6, -6] }
                }
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 flex h-20 w-24 items-center justify-center rounded-2xl border-2 border-[#F0B31C] bg-[#F0B31C] text-black shadow-2xl"
              >
                <Mail className="h-9 w-9" />
              </motion.div>

              <p className="relative z-10 mt-4 font-label text-[10px] font-bold tracking-[0.22em] text-white/75 uppercase">
                Direct Engineering Channel
              </p>
            </div>

            {/* Contact Info Block */}
            <div className="space-y-3 rounded-2xl border border-black/10 bg-white/95 p-6 dark:border-white/10 dark:bg-[#161611]/92">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-label text-[10px] font-bold tracking-[0.2em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
                    Email Address
                  </p>
                  <a
                    href={`mailto:${profileData.email}`}
                    className="mt-0.5 block font-mono text-sm font-medium text-black hover:underline hover:decoration-[#F0B31C] hover:decoration-2 hover:underline-offset-4 dark:text-[#FAFAF7]"
                  >
                    {profileData.email}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-black/12 bg-[#FAFAF7] px-3 font-label text-[10px] font-bold tracking-wider text-black uppercase transition-colors hover:border-[#F0B31C] hover:bg-[#FEF6DD] dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#C8920A] dark:text-[#F0B31C]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid gap-2.5 border-t border-black/10 pt-3 dark:border-white/10 sm:grid-cols-2">
                <a
                  href={profileData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-black/10 bg-[#FAFAF7] p-3 transition-colors hover:border-[#F0B31C] hover:bg-[#FEF6DD] dark:border-white/12 dark:bg-[#0B0B09]"
                >
                  <span className="inline-flex items-center gap-2 font-label text-xs font-bold tracking-wider text-black uppercase dark:text-[#FAFAF7]">
                    <Linkedin className="h-4 w-4 text-[#C8920A] dark:text-[#F0B31C]" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-black/40 group-hover:text-black dark:text-[#FAFAF7]/45 dark:group-hover:text-[#F0B31C]" />
                </a>

                <a
                  href={profileData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-black/10 bg-[#FAFAF7] p-3 transition-colors hover:border-[#F0B31C] hover:bg-[#FEF6DD] dark:border-white/12 dark:bg-[#0B0B09]"
                >
                  <span className="inline-flex items-center gap-2 font-label text-xs font-bold tracking-wider text-black uppercase dark:text-[#FAFAF7]">
                    <Github className="h-4 w-4 text-[#C8920A] dark:text-[#F0B31C]" />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-black/40 group-hover:text-black dark:text-[#FAFAF7]/45 dark:group-hover:text-[#F0B31C]" />
                </a>
              </div>

              <a
                href={profileData.resumeUrl}
                download="Siripurapu_Jithamanyu_Resume.pdf"
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-black/12 bg-[#FAFAF7] font-label text-[11px] font-bold tracking-[0.14em] text-black uppercase transition-colors hover:border-[#F0B31C] hover:bg-[#FEF6DD] dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7] dark:hover:border-[#F0B31C] dark:hover:text-[#F0B31C]"
              >
                <Download className="h-3.5 w-3.5 text-[#C8920A] dark:text-[#F0B31C]" />
                <span>Download Resume PDF</span>
              </a>
            </div>
          </MotionReveal>

          {/* Right: Validated Interactive Contact Form */}
          <MotionReveal className="lg:col-span-7" delay={0.1}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-black/10 bg-white/95 p-6 transition-shadow hover:shadow-xl dark:border-white/10 dark:bg-[#161611]/92 sm:p-8"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-black/8 pb-4 dark:border-white/10">
                <h3 className="font-display text-2xl tracking-[0.02em] text-black uppercase dark:text-[#FAFAF7]">
                  Send a Message
                </h3>
                <span className="rounded-md border border-[#F0B31C]/50 bg-[#FEF6DD] px-2.5 py-0.5 font-label text-[10px] font-bold tracking-[0.14em] text-[#8A6205] uppercase dark:border-[#F0B31C]/40 dark:bg-[#F0B31C]/15 dark:text-[#F0B31C]">
                  {hasEmailJsConfig ? 'EmailJS Enabled' : 'Mailto Fallback Ready'}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-label text-[10px] font-bold tracking-[0.18em] text-black/70 uppercase dark:text-[#FAFAF7]/75"
                  >
                    Name <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-err' : undefined}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-black/12 bg-[#FAFAF7] px-3.5 py-2.5 text-sm text-black transition-colors placeholder:text-black/40 focus:border-[#F0B31C] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7] dark:placeholder:text-[#FAFAF7]/40 dark:focus:border-[#F0B31C]"
                  />
                  {errors.name && (
                    <p id="contact-name-err" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-label text-[10px] font-bold tracking-[0.18em] text-black/70 uppercase dark:text-[#FAFAF7]/75"
                  >
                    Email <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-err' : undefined}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-black/12 bg-[#FAFAF7] px-3.5 py-2.5 text-sm text-black transition-colors placeholder:text-black/40 focus:border-[#F0B31C] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7] dark:placeholder:text-[#FAFAF7]/40 dark:focus:border-[#F0B31C]"
                  />
                  {errors.email && (
                    <p id="contact-email-err" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-label text-[10px] font-bold tracking-[0.18em] text-black/70 uppercase dark:text-[#FAFAF7]/75"
                >
                  Subject <span className="text-rose-600">*</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-err' : undefined}
                  placeholder="Internship opportunity / Project collaboration"
                  className="w-full rounded-xl border border-black/12 bg-[#FAFAF7] px-3.5 py-2.5 text-sm text-black transition-colors placeholder:text-black/40 focus:border-[#F0B31C] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7] dark:placeholder:text-[#FAFAF7]/40 dark:focus:border-[#F0B31C]"
                />
                {errors.subject && (
                  <p id="contact-subject-err" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-label text-[10px] font-bold tracking-[0.18em] text-black/70 uppercase dark:text-[#FAFAF7]/75"
                >
                  Message <span className="text-rose-600">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-err' : undefined}
                  placeholder="Write your message here..."
                  className="w-full resize-y rounded-xl border border-black/12 bg-[#FAFAF7] px-3.5 py-2.5 text-sm text-black transition-colors placeholder:text-black/40 focus:border-[#F0B31C] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7] dark:placeholder:text-[#FAFAF7]/40 dark:focus:border-[#F0B31C]"
                />
                {errors.message && (
                  <p id="contact-message-err" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <AnimatePresence>
                {statusMessage && (
                  <motion.div
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                    className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
                      statusMessage.type === 'success'
                        ? 'border-[#F0B31C] bg-[#FEF6DD] text-black dark:border-[#F0B31C]/50 dark:bg-[#F0B31C]/15 dark:text-[#FAFAF7]'
                        : statusMessage.type === 'fallback'
                          ? 'border-[#F0B31C]/65 bg-[#FEF6DD] text-[#8A6205] dark:border-[#F0B31C]/45 dark:bg-[#F0B31C]/12 dark:text-[#F0B31C]'
                          : 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {statusMessage.type === 'error' ? (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C8920A] dark:text-[#F0B31C]" />
                    )}
                    <span>{statusMessage.text}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-[11px] text-black/55 dark:text-[#FAFAF7]/60">
                  {hasEmailJsConfig
                    ? 'Submits securely via EmailJS.'
                    : 'Opens your email client via mailto unless EmailJS env keys are configured.'}
                </p>

                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={prefersReducedMotion || submitting ? undefined : { y: -1 }}
                  whileTap={prefersReducedMotion || submitting ? undefined : { scale: 0.98 }}
                  className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg bg-black px-6 font-label text-xs font-bold tracking-[0.14em] text-[#F0B31C] uppercase shadow-sm transition-colors hover:bg-[#1A1A1A] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#F0B31C] dark:text-black dark:hover:bg-[#E0A510]"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
