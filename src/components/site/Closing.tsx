import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useGsap, useMagnetic, EASE } from "@/lib/motion";
<<<<<<< HEAD
import { contactFormSchema, DEFAULT_CONTACT_RECIPIENT } from "@/lib/contact-schema";
import { submitContactInquiry } from "@/lib/contact";
=======
>>>>>>> 1daf3ecd8679a1f84cbd938a6a5a86eaf6a00411
import { Eyebrow } from "./Split";
import { NAV, scrollToId } from "./Shell";
import logoWhite from "@/assets/logo/nirmaan-logo-white.png";
import contactShadedArt from "@/assets/contact-shaded-art.jpg";
import {
<<<<<<< HEAD
=======
  ArrowUpRight,
>>>>>>> 1daf3ecd8679a1f84cbd938a6a5a86eaf6a00411
  CheckCircle2,
  Clock,
  ShieldCheck,
  AlertCircle,
  ArrowRight,
  Check,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
  MapPin,
  Phone,
  Mail,
<<<<<<< HEAD
  Loader2,
=======
  Copy,
  ExternalLink,
>>>>>>> 1daf3ecd8679a1f84cbd938a6a5a86eaf6a00411
} from "lucide-react";

interface FormErrors {
  name?: string;
  email?: string;
<<<<<<< HEAD
  phone?: string;
  message?: string;
}

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
=======
  projectType?: string;
  message?: string;
}

const DISPOSABLE_EMAIL_DOMAINS = [
  "mailinator.com",
  "tempmail.com",
  "guerrillamail.com",
  "10minutemail.com",
  "trashmail.com",
  "sharklasers.com",
  "dispostable.com",
  "getairmail.com",
  "yopmail.com",
  "throwawaymail.com",
];

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const formLoadTime = useRef(Date.now());
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
>>>>>>> 1daf3ecd8679a1f84cbd938a6a5a86eaf6a00411
  const [honeypot, setHoneypot] = useState("");
  const [lastSubmitTime, setLastSubmitTime] = useState(0);

  useMagnetic(ref);

  useGsap(ref, (g, reduced) => {
    if (reduced) return;
    const tl = g.timeline({
      scrollTrigger: { trigger: ref.current, start: "top 75%" },
    });
    tl.from(".ct-art", {
      scale: 0.96,
      y: 18,
      opacity: 0,
      duration: 0.8,
      ease: EASE.cinematic,
    })
      .from(".ct-sub", { y: 20, opacity: 0, duration: 0.6 }, "-=0.3")
      .from(".ct-info > *", { y: 20, opacity: 0, stagger: 0.08, duration: 0.6 }, "-=0.3")
      .from(".ct-field-item", { y: 24, opacity: 0, stagger: 0.08, duration: 0.6 }, "-=0.4")
      .from(".ct-submit", { y: 20, opacity: 0, duration: 0.6 }, "-=0.3");
  });

  const validate = () => {
<<<<<<< HEAD
    const parsed = contactFormSchema.safeParse({
      ...formData,
      honeypot,
    });
    if (parsed.success) {
      setErrors({});
      return true;
    }

    const errs: FormErrors = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (field === "name" && !errs.name) errs.name = issue.message;
      if (field === "email" && !errs.email) errs.email = issue.message;
      if (field === "phone" && !errs.phone) errs.phone = issue.message;
      if (field === "message" && !errs.message) errs.message = issue.message;
    }
    setErrors(errs);
    return false;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitError(null);

    // Anti-bot honeypot: silently drop automated bots that fill hidden fields
    if (honeypot.trim()) {
      setSent(true);
      return;
    }
=======
    const errs: FormErrors = {};
    if (!formData.name.trim()) errs.name = "Please enter your name";
    if (!formData.email.trim()) {
      errs.email = "Please enter your email address";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = "Please enter a valid email address";
    } else {
      const domain = formData.email.split("@")[1]?.toLowerCase();
      if (domain && DISPOSABLE_EMAIL_DOMAINS.includes(domain)) {
        errs.email = "Please provide a valid business or personal email address";
      }
    }

    if (!formData.projectType.trim()) {
      errs.projectType = "Please specify your project type or engagement";
    }

    if (!formData.message.trim()) {
      errs.message = "Please describe your project or challenge";
    } else if (formData.message.trim().length < 8) {
      errs.message = "Please provide at least 8 characters describing your inquiry";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const subjectText = formData.projectType.trim()
    ? `Project Inquiry: ${formData.projectType.trim()} from ${formData.name.trim()}`
    : `Project Inquiry from ${formData.name.trim()}`;

  const bodyText = `Name: ${formData.name.trim()}
Email: ${formData.email.trim()}
${formData.projectType.trim() ? `Project Type: ${formData.projectType.trim()}\n` : ""}
Project Scope:
${formData.message.trim()}`;

  const mailtoUrl = `mailto:contact.nirmaaninnovations@gmail.com?subject=${encodeURIComponent(
    subjectText,
  )}&body=${encodeURIComponent(bodyText)}`;

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=contact.nirmaaninnovations@gmail.com&su=${encodeURIComponent(
    subjectText,
  )}&body=${encodeURIComponent(bodyText)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Anti-bot honeypot: silently drop automated bots that fill hidden fields
    if (honeypot.trim()) return;
>>>>>>> 1daf3ecd8679a1f84cbd938a6a5a86eaf6a00411

    // Rate limiting cooldown: require at least 3 seconds between repeated submissions
    const now = Date.now();
    if (now - lastSubmitTime < 3000) {
<<<<<<< HEAD
      setSubmitError("Please wait a moment before sending another inquiry.");
=======
      setErrors((prev) => ({
        ...prev,
        message: "Please wait a moment before sending another inquiry.",
      }));
>>>>>>> 1daf3ecd8679a1f84cbd938a6a5a86eaf6a00411
      return;
    }

    if (!validate()) return;
<<<<<<< HEAD

    setSubmitting(true);
    try {
      const result = await submitContactInquiry({
        data: {
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          message: formData.message.trim(),
          honeypot,
        },
      });

      if (!result.ok) {
        setSubmitError(
          result.error ??
            `Unable to send your inquiry right now. Please try again or reach us at ${DEFAULT_CONTACT_RECIPIENT}.`,
        );
        return;
      }

      setLastSubmitTime(now);
      setSent(true);
    } catch {
      setSubmitError(
        `Unable to send your inquiry right now. Please try again or reach us at ${DEFAULT_CONTACT_RECIPIENT}.`,
      );
    } finally {
      setSubmitting(false);
=======
    setLastSubmitTime(now);
    setSent(true);

    // Immediately redirect to user's email client addressed to contact.nirmaaninnovations@gmail.com
    window.location.href = mailtoUrl;
  };

  const handleCopyDetails = async () => {
    const text = `To: contact.nirmaaninnovations@gmail.com\nSubject: ${subjectText}\n\n${bodyText}`;
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      // fallback
>>>>>>> 1daf3ecd8679a1f84cbd938a6a5a86eaf6a00411
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      data-theme="cream"
      className="relative bg-[#F8F5EF] py-20 md:py-32 overflow-hidden"
    >
      {/* Ambient background shading & lighting in the gap */}
      <div className="pointer-events-none absolute -left-24 top-1/4 -z-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(247,148,29,0.12)_0%,rgba(7,27,47,0.04)_50%,transparent_70%)] blur-3xl opacity-80" />
      <div className="pointer-events-none absolute right-1/4 top-10 -z-0 h-[450px] w-[450px] rounded-full bg-[radial-gradient(circle,rgba(7,27,47,0.04)_0%,rgba(247,148,29,0.06)_60%,transparent_75%)] blur-3xl opacity-70" />
      <div className="pointer-events-none absolute left-1/3 bottom-10 -z-0 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(247,148,29,0.09)_0%,transparent_70%)] blur-2xl opacity-60" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-8 lg:gap-12 px-5 md:px-8 lg:grid-cols-2 items-stretch">
        {/* Left Column: Oversized Split Layout with Soft Shading Backdrop */}
        <div className="relative rounded-3xl bg-white/45 border border-[#071B2F]/10 p-5 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(7,27,47,0.06)] backdrop-blur-sm flex flex-col justify-between h-full">
          <div>
            <Eyebrow>Initiate A Project</Eyebrow>

            {/* Visual Guide Art (Adjusted Aspect & Framing) */}
            <div className="ct-art group relative my-3 overflow-hidden rounded-2xl border border-[#071B2F]/10 bg-white/60 shadow-[0_12px_36px_rgba(7,27,47,0.08)] transition-transform duration-500 hover:scale-[1.015]">
              <img
                src={contactShadedArt}
                alt="Nimmi — Your friendly guide at Nirmaan Innovations"
                className="aspect-[16/9] w-full max-h-[250px] sm:max-h-[270px] object-cover object-center transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
            </div>

            {/* Content Below Contact Image: Adjusted Heading & Description */}
            <div className="ct-sub mt-4">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#071B2F] tracking-tight">
                Where Ambition Meets <span className="text-[#EE851A]">Execution.</span>
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Have a project in mind, an automation challenge, or digital platforms to scale?
                Connect directly with our founding engineers for a comprehensive project review.
              </p>
            </div>

            {/* Engagement Highlights with Styled Icon Badges */}
            <div className="mt-4 space-y-2 text-xs sm:text-sm text-[#071B2F]/85">
              <div className="flex items-center gap-2.5">
                <div className="size-5 rounded-full bg-[#FAF4EE] border border-[#F7941D]/30 flex items-center justify-center shrink-0">
                  <Check className="size-3 text-[#EE851A]" />
                </div>
                <span className="font-medium">Direct technical review by founding engineers & architects</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="size-5 rounded-full bg-[#FAF4EE] border border-[#F7941D]/30 flex items-center justify-center shrink-0">
                  <Check className="size-3 text-[#EE851A]" />
                </div>
                <span className="font-medium">Milestone-driven prototyping with transparent scoping</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="size-5 rounded-full bg-[#FAF4EE] border border-[#F7941D]/30 flex items-center justify-center shrink-0">
                  <Check className="size-3 text-[#EE851A]" />
                </div>
                <span className="font-medium">Custom digital systems engineered specifically for scale</span>
              </div>
            </div>

            {/* Direct Email Channel */}
            <div className="mt-4 pt-3 border-t border-[#071B2F]/8">
              <a
                href="mailto:contact.nirmaaninnovations@gmail.com"
                className="group/mail inline-flex items-center gap-2.5 text-xs text-[#071B2F] hover:text-[#EE851A] transition-colors"
              >
                <div className="size-7 rounded-xl bg-white border border-[#071B2F]/10 flex items-center justify-center text-[#EE851A] shadow-2xs group-hover/mail:border-[#EE851A]/40 group-hover/mail:scale-105 transition-all">
                  <Mail className="size-3.5" />
                </div>
                <span className="font-mono font-medium">contact.nirmaaninnovations@gmail.com</span>
              </a>
            </div>
          </div>

          <div className="ct-info mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="flex items-center gap-3 text-xs text-[#071B2F] font-medium p-3 rounded-2xl bg-white/80 border border-[#071B2F]/8 shadow-[0_4px_16px_rgba(7,27,47,0.04)] transition-all duration-300 hover:shadow-md hover:border-[#F7941D]/40">
              <div className="grid size-8 place-items-center rounded-xl bg-white border border-border shadow-xs text-[#EE851A] shrink-0">
                <Clock className="size-4" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-[#071B2F] leading-tight">24-Hour Review</p>
                <p className="text-[11px] text-muted-foreground truncate">Prompt turnaround</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs text-[#071B2F] font-medium p-3 rounded-2xl bg-white/80 border border-[#071B2F]/8 shadow-[0_4px_16px_rgba(7,27,47,0.04)] transition-all duration-300 hover:shadow-md hover:border-[#F7941D]/40">
              <div className="grid size-8 place-items-center rounded-xl bg-white border border-border shadow-xs text-[#EE851A] shrink-0">
                <ShieldCheck className="size-4" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-[#071B2F] leading-tight">Code Ownership</p>
                <p className="text-[11px] text-muted-foreground truncate">100% IP protected</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Refined Form with Floating Labels & Underline Focus */}
        <div className="relative rounded-3xl border border-[#071B2F]/15 bg-white p-5 sm:p-8 md:p-10 shadow-2xl flex flex-col justify-between h-full">
          <form
            onSubmit={handleSubmit}
            noValidate
            className={`flex flex-col justify-between h-full space-y-6 transition-all duration-700 ease-out ${
              sent ? "pointer-events-none -translate-y-6 opacity-0" : ""
            }`}
            aria-hidden={sent}
          >
            {/* Anti-Bot Security Honeypot (hidden from human visitors) */}
            <input
              type="text"
              name="_company_site_hp"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="sr-only hidden"
              style={{ display: "none" }}
              aria-hidden="true"
            />

<<<<<<< HEAD
            {/* Full Name Input */}
=======
            {/* Name Input */}
>>>>>>> 1daf3ecd8679a1f84cbd938a6a5a86eaf6a00411
            <div className="ct-field-item group relative">
              <input
                id="name"
                name="name"
                type="text"
<<<<<<< HEAD
                autoComplete="name"
=======
>>>>>>> 1daf3ecd8679a1f84cbd938a6a5a86eaf6a00411
                required
                placeholder=" "
                value={formData.name}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  if (errors.name) setErrors({ ...errors, name: "" });
                }}
                className="peer w-full rounded-none border-0 border-b border-border bg-transparent pb-3 pt-6 text-base md:text-lg text-[#071B2F] outline-none transition-colors duration-500 focus:border-[#F7941D]"
              />
              <label
                htmlFor="name"
                className="pointer-events-none absolute left-0 top-6 text-sm md:text-base text-muted-foreground transition-all duration-500 ease-out peer-focus:top-0 peer-focus:text-xs peer-focus:text-[#071B2F] peer-focus:font-semibold peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:font-semibold"
              >
<<<<<<< HEAD
                Full Name *
=======
                Your Name *
>>>>>>> 1daf3ecd8679a1f84cbd938a6a5a86eaf6a00411
              </label>
              <span
                aria-hidden
                className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#F7941D] transition-transform duration-500 ease-out peer-focus:scale-x-100"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-rose-500 flex items-center gap-1 font-medium">
                  <AlertCircle className="size-3" />
                  {errors.name}
                </p>
              )}
            </div>

<<<<<<< HEAD
            {/* Email Address Input */}
=======
            {/* Email Input */}
>>>>>>> 1daf3ecd8679a1f84cbd938a6a5a86eaf6a00411
            <div className="ct-field-item group relative">
              <input
                id="email"
                name="email"
                type="email"
<<<<<<< HEAD
                autoComplete="email"
=======
>>>>>>> 1daf3ecd8679a1f84cbd938a6a5a86eaf6a00411
                required
                placeholder=" "
                value={formData.email}
                onChange={(e) => {
                  setFormData({ ...formData, email: e.target.value });
                  if (errors.email) setErrors({ ...errors, email: "" });
                }}
                className="peer w-full rounded-none border-0 border-b border-border bg-transparent pb-3 pt-6 text-base md:text-lg text-[#071B2F] outline-none transition-colors duration-500 focus:border-[#F7941D]"
              />
              <label
                htmlFor="email"
                className="pointer-events-none absolute left-0 top-6 text-sm md:text-base text-muted-foreground transition-all duration-500 ease-out peer-focus:top-0 peer-focus:text-xs peer-focus:text-[#071B2F] peer-focus:font-semibold peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:font-semibold"
              >
<<<<<<< HEAD
                Email Address *
=======
                Work Email Address *
>>>>>>> 1daf3ecd8679a1f84cbd938a6a5a86eaf6a00411
              </label>
              <span
                aria-hidden
                className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#F7941D] transition-transform duration-500 ease-out peer-focus:scale-x-100"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-rose-500 flex items-center gap-1 font-medium">
                  <AlertCircle className="size-3" />
                  {errors.email}
                </p>
              )}
            </div>

<<<<<<< HEAD
            {/* Phone Number Input */}
            <div className="ct-field-item group relative">
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                placeholder=" "
                value={formData.phone}
                onChange={(e) => {
                  setFormData({ ...formData, phone: e.target.value });
                  if (errors.phone) setErrors({ ...errors, phone: "" });
=======
            {/* Project Type / Engagement Input */}
            <div className="ct-field-item group relative">
              <input
                id="projectType"
                name="projectType"
                type="text"
                required
                placeholder=" "
                value={formData.projectType}
                onChange={(e) => {
                  setFormData({ ...formData, projectType: e.target.value });
                  if (errors.projectType) setErrors({ ...errors, projectType: "" });
>>>>>>> 1daf3ecd8679a1f84cbd938a6a5a86eaf6a00411
                }}
                className="peer w-full rounded-none border-0 border-b border-border bg-transparent pb-3 pt-6 text-base md:text-lg text-[#071B2F] outline-none transition-colors duration-500 focus:border-[#F7941D]"
              />
              <label
<<<<<<< HEAD
                htmlFor="phone"
                className="pointer-events-none absolute left-0 top-6 text-sm md:text-base text-muted-foreground transition-all duration-500 ease-out peer-focus:top-0 peer-focus:text-xs peer-focus:text-[#071B2F] peer-focus:font-semibold peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:font-semibold"
              >
                Phone Number *
=======
                htmlFor="projectType"
                className="pointer-events-none absolute left-0 top-6 text-sm md:text-base text-muted-foreground transition-all duration-500 ease-out peer-focus:top-0 peer-focus:text-xs peer-focus:text-[#071B2F] peer-focus:font-semibold peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:font-semibold"
              >
                Project Type / Engagement *
>>>>>>> 1daf3ecd8679a1f84cbd938a6a5a86eaf6a00411
              </label>
              <span
                aria-hidden
                className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#F7941D] transition-transform duration-500 ease-out peer-focus:scale-x-100"
              />
<<<<<<< HEAD
              {errors.phone && (
                <p className="mt-1 text-xs text-rose-500 flex items-center gap-1 font-medium">
                  <AlertCircle className="size-3" />
                  {errors.phone}
=======
              {errors.projectType && (
                <p className="mt-1 text-xs text-rose-500 flex items-center gap-1 font-medium">
                  <AlertCircle className="size-3" />
                  {errors.projectType}
>>>>>>> 1daf3ecd8679a1f84cbd938a6a5a86eaf6a00411
                </p>
              )}
            </div>

<<<<<<< HEAD
            {/* Project Description Area */}
=======
            {/* Message Area */}
>>>>>>> 1daf3ecd8679a1f84cbd938a6a5a86eaf6a00411
            <div className="ct-field-item group relative">
              <textarea
                id="message"
                name="message"
                rows={3}
                required
                placeholder=" "
                value={formData.message}
                onChange={(e) => {
                  setFormData({ ...formData, message: e.target.value });
                  if (errors.message) setErrors({ ...errors, message: "" });
                }}
                className="peer w-full rounded-none border-0 border-b border-border bg-transparent pb-3 pt-6 text-base text-[#071B2F] outline-none transition-colors duration-500 focus:border-[#F7941D] resize-none"
              />
              <label
                htmlFor="message"
                className="pointer-events-none absolute left-0 top-6 text-sm md:text-base text-muted-foreground transition-all duration-500 ease-out peer-focus:top-0 peer-focus:text-xs peer-focus:text-[#071B2F] peer-focus:font-semibold peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:font-semibold"
              >
<<<<<<< HEAD
                Project Description *
=======
                Tell us about what you want to build *
>>>>>>> 1daf3ecd8679a1f84cbd938a6a5a86eaf6a00411
              </label>
              <span
                aria-hidden
                className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#F7941D] transition-transform duration-500 ease-out peer-focus:scale-x-100"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-rose-500 flex items-center gap-1 font-medium">
                  <AlertCircle className="size-3" />
                  {errors.message}
                </p>
              )}
            </div>

            {/* Animated Submit Button (Magnetic, Fill-Sweep Hover) */}
<<<<<<< HEAD
            <div className="pt-4 mt-auto space-y-3">
              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700 font-medium"
                >
                  <AlertCircle className="size-4 shrink-0 mt-0.5 text-rose-500" />
                  <span>{submitError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                data-cursor
                data-magnetic
                className="ct-submit btn-magnetic relative overflow-hidden group inline-flex items-center gap-3 rounded-full bg-[#071B2F] px-8 py-4 font-semibold text-white shadow-xl transition-transform duration-300 hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 text-sm sm:text-base"
              >
                {/* Fill-sweep hover background */}
                <span className="absolute inset-0 bg-[#F7941D] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out group-disabled:hidden" />
                <span className="relative z-10 flex items-center gap-2">
                  {submitting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <ArrowRight className="size-4" />
                    </>
                  )}
=======
            <div className="pt-4 mt-auto">
              <button
                type="submit"
                data-cursor
                data-magnetic
                className="ct-submit btn-magnetic relative overflow-hidden group inline-flex items-center gap-3 rounded-full bg-[#071B2F] px-8 py-4 font-semibold text-white shadow-xl transition-transform duration-300 hover:scale-[1.02] text-sm sm:text-base"
              >
                {/* Fill-sweep hover background */}
                <span className="absolute inset-0 bg-[#F7941D] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                <span className="relative z-10 flex items-center gap-2">
                  <span>Send Message</span>
                  <ArrowRight className="size-4" />
>>>>>>> 1daf3ecd8679a1f84cbd938a6a5a86eaf6a00411
                </span>
              </button>
            </div>
          </form>

<<<<<<< HEAD
          {/* Success State */}
=======
          {/* Success / Redirect State */}
>>>>>>> 1daf3ecd8679a1f84cbd938a6a5a86eaf6a00411
          <div
            role="status"
            aria-live="polite"
            className={`absolute inset-0 flex flex-col items-center justify-center p-6 sm:p-8 text-center transition-all delay-100 duration-700 ease-out ${
              sent ? "opacity-100" : "pointer-events-none translate-y-6 opacity-0"
            }`}
          >
            {sent && (
              <div className="w-full max-w-md flex flex-col items-center">
                <div className="grid size-14 sm:size-16 place-items-center rounded-full bg-[#F7941D] text-white shadow-lg">
                  <CheckCircle2 className="size-7 sm:size-8" />
                </div>
                <h3 className="mt-4 sm:mt-5 font-display text-2xl sm:text-3xl font-extrabold text-[#071B2F]">
<<<<<<< HEAD
                  Inquiry Sent!
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Thank you,{" "}
                  <span className="font-semibold text-[#071B2F]">{formData.name.trim()}</span>. Your
                  project inquiry has been sent directly to our team at{" "}
                  <span className="font-semibold text-[#071B2F]">{DEFAULT_CONTACT_RECIPIENT}</span>.
                  We&apos;ll reply to{" "}
                  <span className="font-semibold text-[#071B2F]">{formData.email.trim()}</span>{" "}
                  within 24 hours.
                </p>

                <div className="mt-6 w-full rounded-2xl border border-[#071B2F]/10 bg-[#F8F5EF]/70 p-4 text-left text-xs space-y-1.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                    Submission Summary
                  </p>
                  <p className="text-[#071B2F]">
                    <span className="font-semibold">Name:</span> {formData.name.trim()}
                  </p>
                  <p className="text-[#071B2F]">
                    <span className="font-semibold">Email:</span> {formData.email.trim()}
                  </p>
                  <p className="text-[#071B2F]">
                    <span className="font-semibold">Phone:</span> {formData.phone.trim()}
                  </p>
                </div>

                <div className="mt-6">
=======
                  Redirecting to Email...
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Your project inquiry has been prepared for{" "}
                  <span className="font-semibold text-[#071B2F]">contact.nirmaaninnovations@gmail.com</span>.
                  Your email client should open automatically.
                </p>

                <div className="mt-5 w-full space-y-2.5">
                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#071B2F] px-4 py-3 text-xs sm:text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-[#F7941D] hover:scale-[1.01]"
                  >
                    <Mail className="size-4" />
                    <span>Open in Gmail (Web)</span>
                    <ExternalLink className="size-3.5 opacity-75" />
                  </a>

                  <a
                    href={mailtoUrl}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#071B2F]/20 bg-white px-4 py-2.5 text-xs sm:text-sm font-medium text-[#071B2F] shadow-xs transition-all duration-300 hover:border-[#F7941D] hover:text-[#F7941D]"
                  >
                    <ArrowUpRight className="size-4" />
                    <span>Open in Default Mail App</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyDetails}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#071B2F]/25 bg-slate-50/80 px-4 py-2.5 text-xs font-mono font-medium text-slate-700 hover:bg-white hover:border-[#071B2F]/40 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="size-3.5 text-emerald-600" />
                        <span className="text-emerald-700 font-semibold">Message Copied to Clipboard!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="size-3.5 text-slate-500" />
                        <span>Copy Message Details</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-5">
>>>>>>> 1daf3ecd8679a1f84cbd938a6a5a86eaf6a00411
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
<<<<<<< HEAD
                      setSubmitError(null);
                      setFormData({
                        name: "",
                        email: "",
                        phone: "",
=======
                      setFormData({
                        name: "",
                        email: "",
                        projectType: "",
>>>>>>> 1daf3ecd8679a1f84cbd938a6a5a86eaf6a00411
                        message: "",
                      });
                    }}
                    className="link-u text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground hover:text-[#071B2F]"
                  >
<<<<<<< HEAD
                    ← Submit Another Inquiry
=======
                    ← Edit or Submit Another Inquiry
>>>>>>> 1daf3ecd8679a1f84cbd938a6a5a86eaf6a00411
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Seamless Feather Blend into Deep Navy */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 md:h-48 bg-gradient-to-b from-transparent via-[#071B2F]/60 to-[#071B2F] z-10" />
    </section>
  );
}

/**
 * PHASE 9 — CINEMATIC CLOSING / "HAVE AN IDEA? LET'S BUILD IT."
 * Deep navy background with subtle blueprint grid, floating contextual pill badges,
 * oversized typography with orange "It.", and dual CTA buttons.
 */
export function FinalCTA() {
  const ref = useRef<HTMLElement>(null);
  useMagnetic(ref);

  useGsap(ref, (g, reduced) => {
    if (reduced) return;

    // Heading lines entrance
    g.from(".cta-title-line", {
      y: 35,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: EASE.cinematic,
      scrollTrigger: { trigger: ref.current, start: "top 85%" },
    });
  });

  return (
    <section
      ref={ref}
      data-theme="navy"
      className="relative flex flex-col justify-center items-center overflow-hidden bg-[#071B2F] text-white py-16 sm:py-24"
    >
      {/* Blueprint Coordinate Grid Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.09) 1px, transparent 1px)`,
          backgroundSize: "44px 44px",
        }}
      />

      {/* Floating Pill Badges */}
      {/* Top Left: ✓ Designed */}
      <div className="cta-pill absolute left-4 sm:left-10 lg:left-20 top-12 sm:top-16 hidden xs:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0A223B]/60 px-4 py-1.5 text-xs font-medium text-white/70 backdrop-blur-md shadow-sm select-none">
        <Check className="size-3 text-white/80" />
        <span>Designed</span>
      </div>

      {/* Bottom Left: Ideas 💡 */}
      <div className="cta-pill absolute left-6 sm:left-14 lg:left-28 bottom-12 sm:bottom-16 hidden xs:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0A223B]/60 px-4 py-1.5 text-xs font-medium text-white/70 backdrop-blur-md shadow-sm select-none">
        <span>Ideas</span>
        <span className="text-sm">💡</span>
      </div>

      {/* Top Right: Built to Scale */}
      <div className="cta-pill absolute right-4 sm:right-10 lg:right-20 top-12 sm:top-16 hidden xs:inline-flex items-center rounded-full border border-white/10 bg-[#0A223B]/60 px-4 py-1.5 text-xs font-medium text-white/70 backdrop-blur-md shadow-sm select-none">
        <span>Built to Scale</span>
      </div>

      {/* Bottom Right: Real Impact */}
      <div className="cta-pill absolute right-6 sm:right-14 lg:right-28 bottom-14 sm:bottom-20 hidden xs:inline-flex items-center rounded-full border border-white/10 bg-[#0A223B]/60 px-4 py-1.5 text-xs font-medium text-white/70 backdrop-blur-md shadow-sm select-none">
        <span>Real Impact</span>
      </div>

      {/* Central Content */}
      <div className="relative z-20 mx-auto max-w-4xl px-5 text-center sm:px-8">
        {/* Main Heading */}
        <h2 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-extrabold tracking-tight leading-[1.05]">
          <span className="cta-title-line block text-white">Have an Idea?</span>
          <span className="cta-title-line block text-white mt-1 sm:mt-2">Let's Build</span>
          <span className="cta-title-line block text-[#F7941D] mt-1 sm:mt-2">It.</span>
        </h2>

        {/* Narrative Subtext */}
        <p className="mx-auto mt-5 sm:mt-6 max-w-2xl text-center text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          From websites and software to automation and complete digital products, Nirmaan
          Innovations helps turn ideas into working technology.
        </p>

        {/* Action Buttons: Always Visible */}
        <div className="relative z-30 mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("contact");
            }}
            data-cursor
            className="inline-flex items-center gap-2.5 rounded-full bg-[#F7941D] px-8 py-3.5 text-sm sm:text-base font-bold text-white shadow-[0_4px_24px_rgba(247,148,29,0.4)] transition-all duration-300 hover:bg-[#e07f12] hover:scale-105 hover:shadow-[0_8px_32px_rgba(247,148,29,0.55)] cursor-pointer"
          >
            <span>Start Project</span>
            <ArrowRight className="size-4" />
          </a>

          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("services");
            }}
            data-cursor
            className="inline-flex items-center gap-2 rounded-full border-2 border-white/25 bg-white/[0.08] px-8 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20 hover:border-white/50 hover:scale-105 cursor-pointer"
          >
            <span>Explore Services</span>
          </a>
        </div>
      </div>
    </section>
  );
}

interface SocialPlatform {
  name: string;
  href: string;
  icon: typeof Instagram;
}

const SOCIAL_PLATFORMS: SocialPlatform[] = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/nirmaan-innovations",
    icon: Linkedin,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/nirmaan.innovations",
    icon: Instagram,
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/nirmaan_in",
    icon: Twitter,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@nirmaan.innovations",
    icon: Youtube,
  },
];

/**
 * PHASE 9 — STUDIO FOOTER
 * Existing logo, nav columns with underline-slide hover, socials,
 * back-to-top with smooth scroll, and giant faint "NIRMAAN" wordmark.
 */
export function Footer() {
  const ref = useRef<HTMLElement>(null);
  useMagnetic(ref);

  useGsap(ref, (g, reduced) => {
    if (reduced) return;
    g.from(".ft-col", {
      y: 25,
      opacity: 0,
      stagger: 0.08,
      duration: 0.8,
      ease: EASE.primary,
      scrollTrigger: { trigger: ref.current, start: "top 90%" },
    });
  });

  return (
    <footer
      ref={ref}
      data-theme="navy"
      className="relative bg-[#061626] text-white pt-20 pb-12 border-t border-white/10 overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1.4fr]">
          {/* Col 1: Logo & Studio Mission */}
          <div className="ft-col space-y-4">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("top");
              }}
              className="inline-block group"
            >
              <img
                src={logoWhite}
                alt="Nirmaan Innovations"
                loading="eager"
                decoding="sync"
                className="h-11 sm:h-12 md:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.dataset["tried"]) {
                    target.dataset["tried"] = "true";
                    target.src = "/assets/logo/nirmaan-logo-white.png";
                  } else if (target.dataset["tried"] === "true") {
                    target.dataset["tried"] = "fallback";
                    target.src = "/logo/nirmaan-logo-white.png";
                  }
                }}
              />
            </a>
            <p className="max-w-xs text-xs sm:text-sm text-white/70 leading-relaxed">
              We build digital solutions that move businesses forward. Technology engineered for
              real-world impact.
            </p>

            {/* Social Media Platform Icons */}
            <div className="pt-2">
              <p className="font-mono text-[10.5px] uppercase tracking-wider text-white/40 mb-3 font-semibold">
                Follow Our Work
              </p>
              <div className="flex items-center gap-2.5 flex-wrap">
                {SOCIAL_PLATFORMS.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.name}
                      title={s.name}
                      data-magnetic
                      className="group grid size-9 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition-all duration-300 hover:scale-110 hover:border-[#F7941D] hover:bg-[#F7941D] hover:text-[#071B2F] hover:shadow-[0_0_15px_rgba(247,148,29,0.5)]"
                    >
                      <Icon className="size-4 transition-transform group-hover:scale-110" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Col 2: Explore (Underline-Slide Hover) */}
          <div className="ft-col">
            <p className="font-mono text-xs uppercase tracking-widest text-white/40 font-bold mb-4">
              Explore
            </p>
            <ul className="space-y-2.5">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToId(n.id);
                    }}
                    className="link-u text-xs sm:text-sm text-white/80 hover:text-[#F7941D] transition-colors"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Studio Address & Contact */}
          <div className="ft-col flex flex-col justify-between">
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-widest text-white/40 font-bold mb-3">
                Contact & Address
              </p>

              <div className="space-y-3.5 text-xs sm:text-sm text-white/80">
                {/* Office / Studio Address */}
                <div className="flex items-start gap-2.5">
                  <MapPin className="size-4 text-[#F7941D] shrink-0 mt-0.5" />
                  <div className="leading-snug">
                    <span className="font-semibold text-white block">
                      Nirmaan Innovations Studio
                    </span>
                    <span className="text-white/70 text-xs">Rajkot, Gujarat, India</span>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center gap-2.5">
                  <Mail className="size-4 text-[#F7941D] shrink-0" />
                  <a
                    href="mailto:contact.nirmaaninnovations@gmail.com"
                    className="hover:text-[#F7941D] transition-colors text-white/90"
                  >
                    contact.nirmaaninnovations@gmail.com
                  </a>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-2.5">
                  <Phone className="size-4 text-[#F7941D] shrink-0" />
                  <a
                    href="tel:+919909055454"
                    className="hover:text-[#F7941D] transition-colors text-white/90"
                  >
                    +91 99090 55454
                  </a>
                </div>
              </div>

              {/* Direct Initiation Link */}
              <div className="pt-2">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId("contact");
                  }}
                  className="link-u inline-flex items-center gap-1.5 font-semibold text-xs text-[#F7941D] hover:underline"
                >
                  <span>Initiate a Project</span>
                  <ArrowRight className="size-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Legal & Social Links */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50">
          <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
            <p>© 2026 Nirmaan Innovations. All rights reserved.</p>
            <span>·</span>
            <Link to="/privacy" className="hover:text-[#F7941D] transition-colors">
              Privacy Policy
            </Link>
            <span>·</span>
            <Link to="/terms" className="hover:text-[#F7941D] transition-colors">
              Terms of Service
            </Link>
          </div>
          <div className="flex items-center gap-3 sm:gap-4 text-xs flex-wrap">
            <a
              href="https://www.linkedin.com/company/nirmaan-innovations"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F7941D] transition-colors"
            >
              LinkedIn
            </a>
            <span>·</span>
            <a
              href="https://www.instagram.com/nirmaan.innovations"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F7941D] transition-colors"
            >
              Instagram
            </a>
            <span>·</span>
            <a
              href="https://x.com/nirmaan_in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F7941D] transition-colors"
            >
              X / Twitter
            </a>
            <span>·</span>
            <a
              href="https://www.youtube.com/@nirmaan.innovations"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F7941D] transition-colors"
            >
              YouTube
            </a>
          </div>
        </div>
      </div>

      {/* Giant Faint "NIRMAAN" Background Wordmark */}
      <div
        aria-hidden
        className="pointer-events-none select-none text-center w-full mt-6 -mb-6 overflow-hidden"
      >
        <span className="font-display font-black text-[clamp(4.5rem,19vw,17rem)] leading-none text-white/[0.03] tracking-tighter block">
          NIRMAAN
        </span>
      </div>
    </footer>
  );
}
