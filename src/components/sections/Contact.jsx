import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiCheck,
  FiCompass,
  FiCopy,
  FiHexagon,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
} from "react-icons/fi";
import {
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import Button from "../ui/Button";
import Container from "../ui/Container";
import Magnetic from "../ui/Magnetic";
import SectionHeading from "../ui/SectionHeading";
import siteData from "../../data/site";
import useReducedMotion from "../../hooks/useReducedMotion";

const INQUIRY_TRACKS = [
  {
    id: "Civil Engineering",
    code: "01 // CIVIL ENGG",
    label: "Civil Engineering",
    Icon: FiCompass,
    topics: [
      "Site Supervision & RCC Execution",
      "AutoCAD Working Drawings & BBS",
      "BOQ & Quantity Estimation",
      "Junior Civil Engineer Opportunity",
    ],
  },
  {
    id: "Diamond Business",
    code: "02 // DIAMOND TRADE",
    label: "Diamond Business",
    Icon: FiHexagon,
    topics: [
      "Polished Diamond Assortment & 4Cs QA",
      "Bhavnagar / Jasdan / Amreli / Surat Trade",
      "Wholesale B2B / Memo Inquiry",
      "Connect with Mr. Ashokbhai & Jay Karetiya",
    ],
  },
];

const SOCIAL_ICON_MAP = {
  LinkedIn: FaLinkedinIn,
  Instagram: FaInstagram,
  "X / Twitter": FaXTwitter,
  YouTube: FaYoutube,
};

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  track: INQUIRY_TRACKS[0].id,
  topic: INQUIRY_TRACKS[0].topics[0],
  message: "",
  botcheck: "",
};

function validateField(name, value) {
  const trimmed = String(value || "").trim();
  if (name === "name") {
    if (!trimmed) return "Please enter your full name.";
    if (trimmed.length < 2) return "Name must be at least 2 characters.";
  }
  if (name === "email") {
    if (!trimmed) return "Please enter your email address.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return "Please enter a valid email address.";
    }
  }
  if (name === "phone") {
    if (!trimmed) return "Please enter a contact number.";
    if (!/^[+\d\s()-]{8,18}$/.test(trimmed)) {
      return "Please enter a valid phone or WhatsApp number.";
    }
  }
  if (name === "message") {
    if (!trimmed) return "Please share brief details about your inquiry.";
    if (trimmed.length < 10) return "Please enter at least 10 characters.";
  }
  return "";
}

/**
 * High-contrast, sharp Contact Section:
 * - Left: Executive dark direct-desk card (click-to-copy email & phone, WhatsApp CTA),
 *   Civil & Diamond operating hub cards, socials, and framed monochrome map.
 * - Right: Architectural inquiry form with Civil vs Diamond track toggle, floating labels,
 *   real-time validation, honeypot, and SVG checkmark confirmation.
 */
export function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [toast, setToast] = useState("");

  const prefersReducedMotion = useReducedMotion();

  const currentTrackObj =
    INQUIRY_TRACKS.find((t) => t.id === form.track) || INQUIRY_TRACKS[0];

  const handleCopy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setToast(`${label} copied`);
    } catch {
      setToast(`Unable to copy ${label}`);
    }
    setTimeout(() => setToast(""), 2400);
  };

  const handleTrackSelect = (trackObj) => {
    setForm((prev) => ({
      ...prev,
      track: trackObj.id,
      topic: trackObj.topics[0],
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.botcheck) {
      setStatus("success");
      return;
    }

    const fieldsToCheck = ["name", "email", "phone", "message"];
    const nextErrors = {};
    fieldsToCheck.forEach((f) => {
      const err = validateField(f, form[f]);
      if (err) nextErrors[f] = err;
    });

    setTouched({ name: true, email: true, phone: true, message: true });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    setServerMessage("");

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;
    if (!accessKey) {
      setTimeout(() => {
        setStatus("success");
        setServerMessage(
          "Inquiry validated (demo mode — add VITE_WEB3FORMS_KEY in .env to enable live email delivery)."
        );
      }, 550);
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[${form.track}] New Inquiry from ${form.name} — ${form.topic}`,
          from_name: `${siteData.fullName} Portfolio`,
          name: form.name,
          email: form.email,
          phone: form.phone,
          inquiry_track: form.track,
          topic: form.topic,
          message: form.message,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setStatus("success");
        setServerMessage(
          `Thank you, ${form.name}. Mr. Jay Karetiya will respond within 24 hours.`
        );
      } else {
        setStatus("error");
        setServerMessage(data.message || "Submission failed. Please try WhatsApp or phone.");
      }
    } catch {
      setStatus("error");
      setServerMessage("Network error while sending inquiry. Please try again.");
    }
  };

  const whatsappHref = `https://wa.me/${siteData.whatsappNumber}?text=${encodeURIComponent(
    siteData.whatsappMessage
  )}`;

  return (
    <>
      <section
        id="contact"
        className="relative overflow-x-clip border-b border-zinc-300 bg-zinc-50 py-24 sm:py-32"
      >
        {/* Crisp Copy Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="fixed bottom-24 right-6 z-50 flex items-center gap-2.5 rounded-sm border border-[#FF5A00] bg-[#0A0A0A] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white shadow-xl"
            >
              <FiCheck className="h-3.5 w-3.5 text-[#FF5A00]" aria-hidden="true" />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <Container>
          <div className="grid items-end gap-6 border-b border-zinc-300 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                label="CONTACT"
                title="Let’s connect directly,"
                mutedTitle="with clarity & trust."
              />
            </div>
            <p className="text-sm leading-relaxed text-zinc-600 lg:col-span-5 lg:justify-self-end">
              Reach out for Civil Engineering site/CAD roles or wholesale inquiries in our
              family Diamond Business across Bhavnagar, Jasdan, Amreli &amp; Surat.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            {/* LEFT COLUMN: Sharp Dark Direct Desk + Operating Hubs + Map */}
            <div className="space-y-5 lg:col-span-5">
              {/* High-Contrast Dark Executive Direct Card */}
              <div className="relative rounded-sm border border-[#0A0A0A] bg-[#0A0A0A] p-6 text-white">
                <div className="mb-5 flex items-center justify-between border-b border-white/15 pb-3.5 font-mono text-[10px] uppercase tracking-[0.18em]">
                  <span className="inline-flex items-center gap-2 text-[#FF5A00]">
                    <span className="h-2 w-2 bg-[#FF5A00]" aria-hidden="true" />
                    DIRECT DESK
                  </span>
                  <span className="text-zinc-400">REPLY &lt; 24 HRS</span>
                </div>

                {/* Email Row */}
                <div className="flex items-center justify-between gap-3 border-b border-white/10 py-3.5">
                  <a
                    href={`mailto:${siteData.email}`}
                    className="flex min-w-0 items-center gap-3.5 text-white transition-colors hover:text-[#FF5A00]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-white/20 bg-white/5 text-[#FF5A00]">
                      <FiMail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-400">
                        Email
                      </span>
                      <span className="block truncate text-sm font-medium">
                        {siteData.email}
                      </span>
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(siteData.email, "Email")}
                    aria-label="Copy email address"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-white/20 text-zinc-300 transition-colors hover:border-[#FF5A00] hover:text-[#FF5A00]"
                  >
                    <FiCopy className="h-4 w-4" />
                  </button>
                </div>

                {/* Phone Row */}
                <div className="flex items-center justify-between gap-3 border-b border-white/10 py-3.5">
                  <a
                    href={siteData.phoneHref}
                    className="flex min-w-0 items-center gap-3.5 text-white transition-colors hover:text-[#FF5A00]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-white/20 bg-white/5 text-[#FF5A00]">
                      <FiPhone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-400">
                        Phone / Direct
                      </span>
                      <span className="block truncate font-mono text-sm font-medium">
                        {siteData.phone}
                      </span>
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(siteData.phone, "Phone number")}
                    aria-label="Copy phone number"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-white/20 text-zinc-300 transition-colors hover:border-[#FF5A00] hover:text-[#FF5A00]"
                  >
                    <FiCopy className="h-4 w-4" />
                  </button>
                </div>

                {/* WhatsApp Action Bar */}
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex min-h-[46px] items-center justify-between rounded-sm border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-emerald-400 transition-colors hover:border-emerald-400 hover:bg-emerald-500/20"
                >
                  <span className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em]">
                    <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </span>
                  <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              {/* Two Operating Hub Cards */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-sm border border-zinc-300 bg-white p-4">
                  <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
                    CIVIL BASE
                  </span>
                  <p className="mt-1 font-display text-sm font-semibold text-[#0A0A0A]">
                    Ahmedabad, Gujarat
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-500">
                    LDCE &apos;26 · Site &amp; CAD
                  </p>
                </div>

                <div className="rounded-sm border border-zinc-300 bg-white p-4">
                  <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#FF5A00]">
                    DIAMOND MARKETS
                  </span>
                  <p className="mt-1 font-display text-sm font-semibold text-[#0A0A0A]">
                    Bhavnagar · Jasdan
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-500">
                    Amreli · Surat, Gujarat
                  </p>
                </div>
              </div>

              {/* Social Connect Bar (Map Removed per request) */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-zinc-300 bg-white px-5 py-4">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-600">
                  <FiMapPin className="h-3.5 w-3.5 text-[#FF5A00]" aria-hidden="true" />
                  GUJARAT, INDIA · CONNECT ONLINE
                </span>

                <div className="flex items-center gap-2">
                  {siteData.socialLinks.map((social) => {
                    const Icon = SOCIAL_ICON_MAP[social.name] || FaLinkedinIn;
                    return (
                      <Magnetic key={social.name} strength={0.2}>
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.name}
                          className="flex h-9 w-9 items-center justify-center rounded-sm border border-zinc-300 bg-zinc-50 text-zinc-700 transition-colors hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white"
                        >
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </Magnetic>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Sharp Inquiry Sheet with Track Switcher */}
            <div className="lg:col-span-7">
              <div className="relative rounded-sm border border-zinc-300 bg-white p-6 sm:p-9">
                {/* Architectural Corner Accents */}
                <span aria-hidden="true" className="absolute -left-px -top-px h-3 w-3 border-l-2 border-t-2 border-[#FF5A00]" />
                <span aria-hidden="true" className="absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-[#0A0A0A]" />

                <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-4">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF5A00]">
                    INQUIRY FORM // SELECT TRACK
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                    DIRECT TO JAY KARETIYA
                  </span>
                </div>

                {status === "success" ? (
                  <div className="flex flex-col items-center justify-center py-14 text-center">
                    <svg
                      width="68"
                      height="68"
                      viewBox="0 0 72 72"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <rect x="6" y="6" width="60" height="60" stroke="#0A0A0A" strokeWidth="2" fill="#F5F5F4" />
                      <motion.path
                        d="M22 37L31 46L50 26"
                        stroke="#FF5A00"
                        strokeWidth="3.5"
                        strokeLinecap="square"
                        initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </svg>

                    <h3 className="mt-6 font-display text-2xl font-semibold text-[#0A0A0A]">
                      Inquiry Received
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-600">
                      {serverMessage}
                    </p>

                    <Button
                      onClick={() => {
                        setForm(INITIAL_FORM);
                        setTouched({});
                        setErrors({});
                        setStatus("idle");
                      }}
                      variant="outline"
                      size="md"
                      className="mt-7"
                    >
                      Send Another Inquiry
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <input
                      type="text"
                      name="botcheck"
                      value={form.botcheck}
                      onChange={handleChange}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />

                    {/* Crisp 2-Option Inquiry Track Toggle */}
                    <div>
                      <span className="mb-2 block font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-500">
                        Inquiry Purpose *
                      </span>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {INQUIRY_TRACKS.map((trackObj) => {
                          const Icon = trackObj.Icon;
                          const isSelected = form.track === trackObj.id;
                          return (
                            <button
                              key={trackObj.id}
                              type="button"
                              onClick={() => handleTrackSelect(trackObj)}
                              aria-pressed={isSelected}
                              className={`flex min-h-[54px] items-center justify-between rounded-sm border px-4 py-3 text-left transition-colors ${
                                isSelected
                                  ? "border-[#0A0A0A] bg-[#0A0A0A] text-white"
                                  : "border-zinc-300 bg-zinc-50 text-zinc-700 hover:border-[#0A0A0A]"
                              }`}
                            >
                              <span className="flex items-center gap-3">
                                <Icon
                                  className={`h-4 w-4 ${
                                    isSelected ? "text-[#FF5A00]" : "text-zinc-500"
                                  }`}
                                  aria-hidden="true"
                                />
                                <span>
                                  <span
                                    className={`block font-mono text-[9px] uppercase tracking-[0.14em] ${
                                      isSelected ? "text-[#FF5A00]" : "text-zinc-400"
                                    }`}
                                  >
                                    {trackObj.code}
                                  </span>
                                  <span className="block font-display text-sm font-semibold">
                                    {trackObj.label}
                                  </span>
                                </span>
                              </span>
                              <span
                                className={`h-2 w-2 ${
                                  isSelected ? "bg-[#FF5A00]" : "bg-zinc-300"
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <FloatingInput
                        id="contact-name"
                        name="name"
                        label="Full Name *"
                        value={form.name}
                        error={errors.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      <FloatingInput
                        id="contact-email"
                        name="email"
                        type="email"
                        label="Email Address *"
                        value={form.email}
                        error={errors.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <FloatingInput
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        label="Phone / WhatsApp *"
                        value={form.phone}
                        error={errors.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />

                      <div>
                        <label
                          htmlFor="contact-topic"
                          className="mb-1.5 block font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-500"
                        >
                          Specific Topic
                        </label>
                        <select
                          id="contact-topic"
                          name="topic"
                          value={form.topic}
                          onChange={handleChange}
                          className="h-[52px] w-full rounded-sm border border-zinc-300 bg-white px-3.5 text-sm font-medium text-[#0A0A0A] transition-colors focus:border-[#0A0A0A] focus:outline-none"
                        >
                          {currentTrackObj.topics.map((topic) => (
                            <option key={topic} value={topic}>
                              {topic}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <div className="relative">
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={4}
                          placeholder=" "
                          value={form.message}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-invalid={Boolean(errors.message)}
                          className={`peer w-full resize-y rounded-sm border bg-white px-4 pb-3 pt-6 text-sm text-[#0A0A0A] transition-colors focus:outline-none ${
                            errors.message
                              ? "border-red-600"
                              : "border-zinc-300 focus:border-[#0A0A0A]"
                          }`}
                        />
                        <label
                          htmlFor="contact-message"
                          className="pointer-events-none absolute left-4 top-2 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[#0A0A0A]"
                        >
                          Location, Requirement &amp; Message *
                        </label>
                      </div>
                      {errors.message && (
                        <p role="alert" className="mt-1.5 font-mono text-[11px] text-red-600">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {status === "error" && serverMessage && (
                      <p
                        role="alert"
                        className="rounded-sm border border-red-300 bg-red-50 p-3 font-mono text-xs text-red-700"
                      >
                        {serverMessage}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        disabled={status === "submitting"}
                        className="w-full sm:w-auto"
                      >
                        <FiSend className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {status === "submitting"
                            ? "Sending Inquiry..."
                            : "Send Inquiry"}
                        </span>
                      </Button>

                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                        +91 93164 85819 · DIRECT
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Mr. Jay Karetiya"
        data-cursor="CHAT"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
      >
        {!prefersReducedMotion && (
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30"
          />
        )}
        <FaWhatsapp className="relative z-10 h-7 w-7" aria-hidden="true" />
      </a>
    </>
  );
}

function FloatingInput({
  id,
  name,
  label,
  type = "text",
  value,
  error,
  onChange,
  onBlur,
}) {
  return (
    <div>
      <div className="relative">
        <input
          id={id}
          name={name}
          type={type}
          placeholder=" "
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={Boolean(error)}
          className={`peer h-[54px] w-full rounded-sm border bg-white px-4 pb-2 pt-5 text-sm text-[#0A0A0A] transition-colors focus:outline-none ${
            error ? "border-red-600" : "border-zinc-300 focus:border-[#0A0A0A]"
          }`}
        />
        <label
          htmlFor={id}
          className="pointer-events-none absolute left-4 top-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-[#0A0A0A]"
        >
          {label}
        </label>
      </div>
      {error && (
        <p role="alert" className="mt-1.5 font-mono text-[11px] text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default Contact;
