import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Compass,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";

import { API_BASE_URL } from "../config/api";

const heroImage = "/images/hero-desktop-1a43e2d810.webp";

/* Palette (from logo): red #d71920 · red dark #b01017 · black #15171c · white · grey #f4f5f7 */

/* -------------------------------------------------------------------------- */
/*  CONFIG                                                                    */
/* -------------------------------------------------------------------------- */

// Contact form submit zalyavar enquiry ya number var WhatsApp madhe janar.
const ENQUIRY_WHATSAPP = "8378913269";

// Google Maps share link (Get Directions button sathi).
const MAPS_URL = "https://maps.app.goo.gl/oU7sCXnYKYz47Guf9";

// Address
const ADDRESS_NAME = "Jai Janardan Auto";
const ADDRESS_LINES = [
  "Nilgiri Bag Rd, Nandurnaka,",
  "Nashik, Maharashtra 422006",
];
const ADDRESS_FULL =
  "Jai Janardan Auto, Nilgiri Bag Rd, Nandurnaka, Nashik, Maharashtra 422006";

// Embedded map (API key lagat nahi).
const MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(
  ADDRESS_FULL
)}&output=embed`;

const team = [
  {
    name: "Santosh Deshmukh",
    marathi: "श्री. संतोष देशमुख",
    phones: ["9881880312", "8975191999"],
    whatsapp: null as string | null,
  },
  {
    name: "Roshan Deshmukh",
    marathi: "श्री. रोशन देशमुख",
    phones: ["8378913269"],
    whatsapp: "8378913269",
  },
];

const interests = [
  "Buying a Vehicle",
  "Selling My Vehicle",
  "Vehicle Finance",
  "General Enquiry",
];

const telHref = (n: string) => `tel:+91${n}`;
const waHref = (n: string, text = "") =>
  `https://wa.me/91${n}${text ? `?text=${text}` : ""}`;
const prettyPhone = (n: string) => `${n.slice(0, 5)} ${n.slice(5)}`;
const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

type FormState = {
  fullName: string;
  phone: string;
  interest: string;
  message: string;
};

const initialForm: FormState = {
  fullName: "",
  phone: "",
  interest: interests[0],
  message: "",
};

/* -------------------------------------------------------------------------- */
/*  STYLES                                                                    */
/* -------------------------------------------------------------------------- */

const fontCss = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap');
.ct-sans { font-family: 'Inter', system-ui, sans-serif; }
.ct-head { font-family: 'Archivo', 'Inter', system-ui, sans-serif; }
`;

const cardClass =
  "rounded-2xl border border-black/10 bg-white shadow-[0_1px_2px_rgba(21,23,28,0.04),0_14px_34px_-20px_rgba(21,23,28,0.25)]";

const inputClass =
  "mt-2 block w-full rounded-xl border border-black/15 bg-[#f4f5f7] px-4 py-3.5 text-base text-[#15171c] outline-none transition placeholder:text-[#15171c]/40 focus:border-[#d71920] focus:bg-white focus:ring-4 focus:ring-[#d71920]/10 sm:text-sm";

const labelClass = "block text-[13px] font-semibold text-[#15171c]";

const errorClass = "mt-1.5 block text-xs font-medium text-[#d71920]";

const rowLinkClass =
  "group/row flex min-h-12 items-center justify-between gap-2 rounded-xl border border-black/10 bg-[#f4f5f7] px-3.5 text-sm font-medium text-[#15171c] transition-all duration-300 hover:border-[#d71920]/60 hover:bg-white active:scale-[0.98]";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d71920]";

/* -------------------------------------------------------------------------- */
/*  COMPONENT                                                                 */
/* -------------------------------------------------------------------------- */

export default function Contact() {
  const reduceMotion = useReducedMotion();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [sent, setSent] = useState(false);
  const [lastLink, setLastLink] = useState("");
  const [submissionError, setSubmissionError] = useState("");

  const fadeUp = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  const update = (field: keyof FormState, value: string) => {
    setForm((p) => ({ ...p, [field]: value }));
    setErrors((p) => ({ ...p, [field]: "" }));
    if (sent) setSent(false);
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    const name = form.fullName.trim();
    const phone = form.phone.trim();
    const message = form.message.trim();

    if (!name) next.fullName = "Please enter your name.";
    if (!phone) next.phone = "Phone number is required.";
    else if (!/^\+?[0-9][0-9\s()-]{7,18}$/.test(phone))
      next.phone = "Enter a valid phone number.";
    if (!message) next.message = "Please tell us how we can help.";
    else if (message.length < 8) next.message = "Please write a little more.";

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const text = encodeURIComponent(
      [
        "*New Enquiry - Jai Janardan Auto*",
        "",
        `Name: ${form.fullName.trim()}`,
        `Phone: ${form.phone.trim()}`,
        `Interested in: ${form.interest}`,
        "",
        `Message: ${form.message.trim()}`,
      ].join("\n")
    );
    const link = waHref(ENQUIRY_WHATSAPP, text);

    // Open the tab during the user gesture so popup blockers do not suppress
    // WhatsApp while the enquiry is being saved.
    const whatsappWindow = window.open("about:blank", "_blank");
    if (whatsappWindow) whatsappWindow.opener = null;
    setSubmissionError("");

    try {
      const response = await fetch(`${API_BASE_URL}/enquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.fullName.trim(),
          phone: form.phone.trim(),
          interest: form.interest,
          message: form.message.trim(),
        }),
      });
      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;
      if (!response.ok || !data?.success) {
        throw new Error(data?.message || "Unable to save the enquiry.");
      }
      if (whatsappWindow) whatsappWindow.location.replace(link);
      else window.location.assign(link);
    } catch (error) {
      console.error("Contact enquiry save failed:", error);
      if (whatsappWindow) whatsappWindow.location.replace(link);
      else window.location.assign(link);
      setSubmissionError(
        "WhatsApp was opened, but this enquiry could not be saved to the admin dashboard."
      );
    }
    setLastLink(link);
    setSent(true);
    setForm(initialForm);
  };

  return (
    <main className="ct-sans min-h-screen overflow-x-hidden bg-[#f4f5f7] text-[#15171c]">
      <style>{fontCss}</style>

      {/* ============================ HERO ============================ */}
      <section className="relative isolate overflow-hidden border-b border-black/10">
        <div className="absolute inset-0 -z-10">
          <img
            src={heroImage}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-[0.14]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/90 to-white" />
          <motion.div
            aria-hidden="true"
            animate={reduceMotion ? undefined : { y: [0, -16, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-20 top-8 h-64 w-64 rounded-full bg-[#d71920]/15 blur-3xl"
          />
        </div>

        <div className="mx-auto max-w-6xl px-4 pb-8 pt-24 sm:px-8 sm:pb-10 sm:pt-28 lg:px-10 lg:pt-32">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex items-center gap-2.5"
          >
            <span className="h-1 w-7 -skew-x-[28deg] bg-[#d71920]" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-wide text-[#15171c]/65 sm:text-sm">
              Get in touch
            </p>
          </motion.div>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="ct-head mt-3 max-w-2xl text-[2rem] font-extrabold leading-[1.1] tracking-tight text-[#15171c] sm:text-5xl lg:text-[3.2rem]"
          >
            Let&apos;s talk about your
            <span className="block text-[#d71920]">next vehicle.</span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="mt-3 max-w-md text-[15px] leading-6 text-[#15171c]/65 sm:mt-4 sm:text-lg sm:leading-7"
          >
            Buying, selling or finance &mdash; call us, chat on WhatsApp or send
            an enquiry. We&apos;ll get back to you quickly.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row"
          >
            <motion.a
              whileTap={{ scale: 0.97 }}
              href={telHref(team[0].phones[0])}
              className={`inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#d71920] px-6 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgba(215,25,32,0.7)] transition hover:-translate-y-0.5 hover:bg-[#b01017] ${focusRing}`}
            >
              <Phone size={16} aria-hidden="true" />
              Call Now
            </motion.a>
            <motion.a
              whileTap={{ scale: 0.97 }}
              href={waHref(ENQUIRY_WHATSAPP)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-emerald-600/25 bg-white px-6 text-sm font-semibold text-emerald-800 transition hover:-translate-y-0.5 hover:border-emerald-600/50 hover:bg-emerald-50"
            >
              <MessageCircle size={16} aria-hidden="true" />
              WhatsApp Us
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* ======================== CONTACT CARDS ======================== */}
      <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-8 sm:pt-8 lg:px-10">
        <div className="grid gap-3 sm:gap-4 md:grid-cols-3">
          {team.map((person, i) => (
            <motion.article
              key={person.name}
              {...fadeUp(i * 0.08)}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              className={`group p-4 transition-colors hover:border-[#d71920]/50 sm:p-5 ${cardClass}`}
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#d71920] text-sm font-bold text-white shadow-md shadow-[#d71920]/25 transition-transform duration-500 group-hover:scale-105">
                  {initials(person.name)}
                </span>
                <div className="min-w-0">
                  <h3 className="ct-head truncate text-lg font-bold tracking-tight text-[#15171c]">
                    {person.name}
                  </h3>
                  <p className="truncate text-xs text-[#15171c]/55">
                    {person.marathi}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex flex-col gap-2 sm:mt-4">
                {person.phones.map((num) => (
                  <a key={num} href={telHref(num)} className={rowLinkClass}>
                    <span className="flex items-center gap-2.5 tracking-wide">
                      <Phone
                        size={15}
                        className="text-[#d71920]"
                        aria-hidden="true"
                      />
                      +91 {prettyPhone(num)}
                    </span>
                    <ArrowRight
                      size={15}
                      className="text-[#d71920]/60 transition-transform duration-300 group-hover/row:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ))}

                {person.whatsapp && (
                  <a
                    href={waHref(person.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/row flex min-h-12 items-center justify-between gap-2 rounded-xl border border-emerald-600/20 bg-emerald-50/70 px-3.5 text-sm font-medium text-emerald-900 transition-all duration-300 hover:border-emerald-600/40 hover:bg-emerald-50 active:scale-[0.98]"
                  >
                    <span className="flex items-center gap-2.5">
                      <MessageCircle
                        size={15}
                        className="text-emerald-700"
                        aria-hidden="true"
                      />
                      Chat on WhatsApp
                    </span>
                    <ArrowRight
                      size={15}
                      className="text-emerald-700/60 transition-transform duration-300 group-hover/row:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                )}
              </div>
            </motion.article>
          ))}

          {/* Location card */}
          <motion.article
            {...fadeUp(0.16)}
            whileHover={reduceMotion ? undefined : { y: -3 }}
            className={`flex flex-col p-4 transition-colors hover:border-[#d71920]/50 sm:p-5 ${cardClass}`}
          >
            <div className="flex items-center gap-3.5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#15171c] text-white">
                <MapPin size={20} aria-hidden="true" />
              </span>
              <div>
                <h3 className="ct-head text-lg font-bold tracking-tight text-[#15171c]">
                  Visit Us
                </h3>
                <p className="text-xs text-[#15171c]/55">{ADDRESS_NAME}</p>
              </div>
            </div>

            <address className="mt-3 flex-1 text-sm not-italic leading-6 text-[#15171c]/65 sm:mt-4">
              <span className="font-semibold text-[#15171c]">
                {ADDRESS_NAME}
              </span>
              {ADDRESS_LINES.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`group/btn mt-3 inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-black/15 bg-[#f4f5f7] px-4 text-sm font-semibold text-[#15171c] transition-all hover:border-[#d71920] hover:bg-white active:scale-[0.98] sm:mt-4 ${focusRing}`}
            >
              <Compass
                size={17}
                className="text-[#d71920] transition-transform duration-500 group-hover/btn:rotate-[30deg]"
                aria-hidden="true"
              />
              Get Directions
            </a>
          </motion.article>
        </div>
      </section>

      {/* ============================ MAP ============================ */}
      <section className="mx-auto max-w-6xl px-4 pt-3 sm:px-8 sm:pt-4 lg:px-10">
        <motion.div
          {...fadeUp(0.1)}
          className={`overflow-hidden p-2 sm:p-3 ${cardClass}`}
        >
          <div className="relative h-[260px] w-full overflow-hidden rounded-xl bg-[#eceef1] sm:h-[340px]">
            <iframe
              title={`${ADDRESS_NAME} location map`}
              src={MAP_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
          <div className="flex flex-col gap-3 px-2 pb-2 pt-3 sm:flex-row sm:items-center sm:justify-between sm:px-3 sm:pt-4">
            <p className="flex items-start gap-2.5 text-sm leading-6 text-[#15171c]/65">
              <MapPin
                size={17}
                className="mt-1 shrink-0 text-[#d71920]"
                aria-hidden="true"
              />
              <span>{ADDRESS_FULL}</span>
            </p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#15171c] px-5 text-sm font-semibold text-white transition hover:bg-[#d71920] active:scale-[0.98] ${focusRing}`}
            >
              <Compass size={16} aria-hidden="true" />
              Open in Google Maps
            </a>
          </div>
        </motion.div>
      </section>

      {/* ========================= CONTACT FORM ========================= */}
      <section
        id="contact-form"
        className="mx-auto max-w-6xl scroll-mt-6 px-4 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14"
      >
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <motion.div {...fadeUp()} className="lg:pt-4">
            <div className="flex items-center gap-2.5">
              <span className="h-1 w-7 -skew-x-[28deg] bg-[#d71920]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-wide text-[#15171c]/65 sm:text-sm">
                Enquiry
              </p>
            </div>
            <h2 className="ct-head mt-3 text-[1.75rem] font-extrabold leading-tight tracking-tight text-[#15171c] sm:text-4xl">
              Send us a message.
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-6 text-[#15171c]/65 sm:text-base">
              Fill in a few details and tap send. Your enquiry opens directly in
              WhatsApp so our team can reply fast.
            </p>

            <div className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-emerald-600/20 bg-emerald-50 px-4 py-2 text-xs font-medium text-emerald-800">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Delivered on WhatsApp
            </div>
          </motion.div>

          <motion.form
            {...fadeUp(0.08)}
            onSubmit={handleSubmit}
            noValidate
            className={`p-4 sm:p-8 ${cardClass}`}
          >
            {submissionError && (
              <p
                role="alert"
                className="mb-5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900"
              >
                {submissionError}
              </p>
            )}
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              <label className={labelClass}>
                Full Name <span className="text-[#d71920]">*</span>
                <input
                  type="text"
                  autoComplete="name"
                  value={form.fullName}
                  onChange={(e) => update("fullName", e.target.value)}
                  className={inputClass}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.fullName)}
                />
                {errors.fullName && (
                  <span className={errorClass}>{errors.fullName}</span>
                )}
              </label>

              <label className={labelClass}>
                Phone Number <span className="text-[#d71920]">*</span>
                <input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  className={inputClass}
                  placeholder="Your mobile number"
                  aria-invalid={Boolean(errors.phone)}
                />
                {errors.phone && (
                  <span className={errorClass}>{errors.phone}</span>
                )}
              </label>

              <label className={`${labelClass} sm:col-span-2`}>
                I&apos;m Interested In
                <div className="relative">
                  <select
                    value={form.interest}
                    onChange={(e) => update("interest", e.target.value)}
                    className={`${inputClass} appearance-none pr-10`}
                  >
                    {interests.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={17}
                    className="pointer-events-none absolute right-4 top-1/2 mt-1 -translate-y-1/2 text-[#d71920]"
                    aria-hidden="true"
                  />
                </div>
              </label>

              <label className={`${labelClass} sm:col-span-2`}>
                Message <span className="text-[#d71920]">*</span>
                <textarea
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  className={`${inputClass} min-h-[120px] resize-y sm:min-h-[140px]`}
                  placeholder="Tell us how we can help..."
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && (
                  <span className={errorClass}>{errors.message}</span>
                )}
              </label>
            </div>

            <div className="mt-5 sm:mt-6">
              <motion.button
                type="submit"
                whileTap={{ scale: 0.98 }}
                className={`group relative inline-flex h-14 w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-[#d71920] px-7 text-sm font-semibold text-white shadow-[0_12px_28px_-14px_rgba(215,25,32,0.8)] transition-colors hover:bg-[#b01017] sm:w-auto ${focusRing}`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-[320%]"
                />
                <Send size={16} aria-hidden="true" />
                Send on WhatsApp
              </motion.button>

              <AnimatePresence>
                {sent && (
                  <motion.div
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: 8, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 flex items-start gap-3 rounded-xl border border-emerald-600/20 bg-emerald-50 p-4 text-sm text-emerald-900">
                      <CheckCircle2
                        size={19}
                        className="mt-0.5 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <p className="leading-6">
                        WhatsApp opened with your enquiry. Just press send
                        there and our team will reply shortly.{" "}
                        <a
                          href={lastLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold underline underline-offset-2"
                        >
                          Didn&apos;t open? Tap here.
                        </a>
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.form>
        </div>
      </section>
    </main>
  );
}