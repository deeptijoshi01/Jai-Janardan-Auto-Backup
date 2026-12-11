import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, type Transition } from "framer-motion";
import { Link } from "react-router-dom";

/* Palette (from logo): red #d71920 · red dark #b01017 · black #15171c · white · grey #f4f5f7 */

/* ----------------------------- DATA ----------------------------- */

const quickLinks = [
  { label: "Buy", text: "Browse available vehicles", to: "/vehicles" },
  { label: "Sell", text: "List your commercial vehicle", to: "/sell-your-vehicle" },
  { label: "Finance", text: "Explore options and estimate EMI", to: "/finance" },
];

const stats = [
  { value: "7+", label: "Vehicle types" },
  { value: "14+", label: "Finance partners" },
];

const pillars = [
  {
    title: "Trusted process",
    text: "Clear vehicle details and transparent pricing at every stage.",
  },
  {
    title: "Wide range",
    text: "Options for different business requirements, in one place.",
  },
];

const offers = [
  {
    title: "Quality vehicle options",
    description:
      "Carefully presented pre-owned vehicles for different business requirements.",
  },
  {
    title: "Transparent deals",
    description:
      "Clear vehicle information and pricing to help customers make informed decisions.",
  },
  {
    title: "Expert guidance",
    description:
      "Support in choosing a vehicle based on your business, usage and budget.",
  },
  {
    title: "End-to-end support",
    description: "Assistance throughout the buying and selling journey.",
  },
];

const vehicleCategories = [
  { name: "Mini Trucks", description: "Compact vehicles for last-mile delivery and city operations." },
  { name: "Pickup Trucks", description: "Versatile transport vehicles for everyday business needs." },
  { name: "Trucks", description: "Reliable options for larger commercial loads." },
  { name: "Tippers", description: "Built for construction, sand, aggregate and site operations." },
  { name: "Trailers", description: "Practical solutions for long-haul and freight movement." },
  { name: "Transit Mixers", description: "Specialised vehicles for construction and concrete operations." },
  { name: "Cars & SUVs", description: "Passenger vehicles for business and family requirements." },
];

const advantages = [
  {
    title: "Reliable vehicle options",
    description:
      "Explore practical commercial vehicle choices for different kinds of work.",
  },
  {
    title: "Straightforward process",
    description:
      "Find vehicle information, compare options and take the next step with clarity.",
  },
  {
    title: "Business-focused guidance",
    description:
      "Consider vehicle use, budget and business requirements as you choose.",
  },
  {
    title: "Customer-first service",
    description: "Get helpful support throughout the buying or selling journey.",
  },
];

const steps = [
  { title: "Explore", description: "Browse vehicles by category, brand and requirement." },
  { title: "Inspect", description: "Review vehicle details, condition and available information." },
  { title: "Discuss", description: "Understand pricing and suitable finance options." },
  { title: "Drive forward", description: "Complete the process and get your vehicle ready for business." },
];

/* ----------------------------- STYLES ----------------------------- */

const fontCss = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap');
.ab-sans { font-family: 'Inter', system-ui, sans-serif; }
.ab-head { font-family: 'Archivo', 'Inter', system-ui, sans-serif; }
`;

const h2 =
  "ab-head mt-3 text-[1.6rem] font-extrabold leading-[1.15] tracking-tight text-[#15171c] sm:text-4xl lg:text-[2.5rem]";

const body = "text-[15px] leading-[1.7] text-[#15171c]/65";

const container = "mx-auto w-full max-w-6xl px-4 sm:px-8 lg:px-10";

const pad = "py-12 sm:py-20 lg:py-24";

const pad2 = (n: number) => String(n + 1).padStart(2, "0");

const focusRing =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d71920] focus-visible:ring-offset-2";

const primaryBtn = `inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#d71920] px-6 text-sm font-semibold text-white shadow-md shadow-[#d71920]/25 transition-colors hover:bg-[#b01017] ${focusRing}`;

const outlineBtn = `inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#15171c]/25 bg-white px-6 text-sm font-semibold text-[#15171c] transition-colors hover:border-[#d71920] hover:text-[#d71920] ${focusRing}`;

const textLink =
  "inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#15171c] underline decoration-[#d71920] decoration-2 underline-offset-[6px] transition-colors hover:text-[#d71920]";

/* ----------------------------- EYEBROW ----------------------------- */

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="h-1 w-7 -skew-x-[28deg] bg-[#d71920]" aria-hidden="true" />
      <p className={`text-xs font-semibold tracking-wide sm:text-sm ${light ? "text-white/85" : "text-[#15171c]/65"}`}>
        {children}
      </p>
    </div>
  );
}

/* ----------------------------- PAGE ----------------------------- */

export default function About() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) => {
    const transition: Transition = {
      duration: 0.45,
      delay: reduceMotion ? 0 : delay,
      ease: "easeOut",
    };
    return {
      initial: reduceMotion ? false : { opacity: 0, y: 12 },
      whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
      viewport: { once: true, amount: 0.15 },
      transition,
    };
  };

  return (
    <main className="ab-sans overflow-x-hidden bg-white text-[#15171c] antialiased">
      <style>{fontCss}</style>

      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden border-b border-black/10 bg-white pt-24 sm:pt-36">
        {/* soft red glow, top right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(215,25,32,0.10)_0%,rgba(215,25,32,0)_70%)]"
        />
        <div className={`${container} relative pb-12 sm:pb-16 lg:pb-20`}>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <motion.div {...reveal()} className="lg:col-span-7">
              <Eyebrow>About us</Eyebrow>
              <h1 className="ab-head mt-4 text-[2rem] font-extrabold leading-[1.1] tracking-tight text-[#15171c] sm:text-5xl lg:text-[3.5rem]">
                Moving businesses forward,{" "}
                <span className="text-[#d71920]">one vehicle at a time.</span>
              </h1>
              <p className={`mt-5 max-w-xl ${body} sm:text-base`}>
                We help businesses find reliable pre-owned commercial vehicles
                that match their work, budget and transportation needs.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/vehicles" className={primaryBtn}>
                  Browse vehicles
                  <ArrowRight size={16} />
                </Link>
                <Link to="/sell-your-vehicle" className={outlineBtn}>
                  Sell your vehicle
                </Link>
              </div>

              <dl className="mt-10 grid max-w-sm grid-cols-2 border-t border-black/10 pt-6">
                {stats.map((s, i) => (
                  <div
                    key={s.label}
                    className={i > 0 ? "border-l border-black/10 pl-6" : ""}
                  >
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="ab-head text-3xl font-extrabold text-[#d71920]">
                      {s.value}
                    </dd>
                    <p className="mt-1 text-xs text-[#15171c]/60">{s.label}</p>
                  </div>
                ))}
              </dl>
            </motion.div>

            {/* Quick links panel */}
            <motion.aside {...reveal(0.08)} className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl bg-[#15171c] p-5 text-white shadow-[0_24px_60px_-24px_rgba(21,23,28,0.6)] sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(215,25,32,0.45)_0%,rgba(215,25,32,0)_70%)]"
                />
                <div className="relative">
                  <Eyebrow light>Get started</Eyebrow>
                  <ul className="mt-4 divide-y divide-white/10">
                    {quickLinks.map((l) => (
                      <li key={l.label}>
                        <Link
                          to={l.to}
                          className="group flex min-h-[64px] items-center justify-between gap-4 py-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d71920]"
                        >
                          <span>
                            <span className="ab-head block text-xl font-bold">
                              {l.label}
                            </span>
                            <span className="mt-0.5 block text-sm text-white/65">
                              {l.text}
                            </span>
                          </span>
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#d71920] text-white transition-colors group-hover:bg-[#b01017]">
                            <ArrowUpRight
                              size={17}
                              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* ============ WHO WE ARE ============ */}
      <section className={`bg-[#f4f5f7] ${pad} border-b border-black/10`}>
        <div className={`${container} grid gap-8 lg:grid-cols-12 lg:gap-16`}>
          <motion.div {...reveal()} className="lg:col-span-5">
            <Eyebrow>Who we are</Eyebrow>
            <h2 className={h2}>A trusted partner for commercial mobility</h2>
          </motion.div>

          <motion.div {...reveal(0.06)} className="lg:col-span-7">
            <p className={body}>
              We are focused on making the process of buying and selling
              commercial vehicles simple, transparent and convenient. From mini
              trucks and pickups to heavy trucks, tippers and other utility
              vehicles, we bring practical options together in one place.
            </p>
            <p className={`mt-4 ${body}`}>
              Our goal is to make vehicle discovery easier for businesses while
              providing clear information, practical guidance and a
              straightforward buying and selling experience.
            </p>

            <dl className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-6">
              {pillars.map((p) => (
                <div
                  key={p.title}
                  className="rounded-xl border-l-4 border-[#d71920] bg-white p-4 shadow-sm"
                >
                  <dt className="ab-head text-lg font-bold text-[#15171c]">
                    {p.title}
                  </dt>
                  <dd className="mt-1 text-sm leading-6 text-[#15171c]/65">{p.text}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </section>

      {/* ============ WHAT WE OFFER ============ */}
      <section className={`bg-white ${pad}`}>
        <div className={container}>
          <motion.div {...reveal()} className="max-w-2xl">
            <Eyebrow>What we offer</Eyebrow>
            <h2 className={h2}>Everything you need to move your business forward</h2>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-14 lg:grid-cols-4">
            {offers.map((o, i) => (
              <motion.article
                key={o.title}
                {...reveal(i * 0.04)}
                className="group rounded-2xl border border-black/10 bg-white p-5 shadow-[0_6px_24px_-18px_rgba(21,23,28,0.45)] transition-all duration-300 hover:border-[#d71920] hover:shadow-[0_14px_34px_-18px_rgba(215,25,32,0.4)] sm:p-6"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d71920] text-xs font-bold text-white shadow-md shadow-[#d71920]/25">
                  {pad2(i)}
                </span>
                <h3 className="ab-head mt-5 text-xl font-bold text-[#15171c]">
                  {o.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#15171c]/65">
                  {o.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ VEHICLE RANGE ============ */}
      <section className={`bg-[#f4f5f7] ${pad} border-y border-black/10`}>
        <div className={container}>
          <motion.div {...reveal()} className="max-w-2xl">
            <Eyebrow>Our vehicle range</Eyebrow>
            <h2 className={h2}>Vehicles built for every business</h2>
            <p className={`mt-4 ${body}`}>
              From everyday delivery vehicles to heavy-duty commercial
              transport, explore options designed for different business needs.
            </p>
          </motion.div>

          <ul className="mt-8 grid border-t border-black/10 lg:mt-12 lg:grid-cols-2 lg:gap-x-16">
            {vehicleCategories.map((v, i) => (
              <motion.li
                key={v.name}
                {...reveal(i * 0.03)}
                className="grid grid-cols-[2.25rem_1fr] gap-3 border-b border-black/10 py-5 sm:grid-cols-[3rem_1fr] sm:py-6"
              >
                <span className="ab-head pt-1 text-sm font-bold text-[#d71920]">
                  {pad2(i)}
                </span>
                <div>
                  <h3 className="ab-head text-lg font-bold text-[#15171c] sm:text-xl">
                    {v.name}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[#15171c]/65">
                    {v.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>

          <Link to="/vehicles" className={`mt-6 ${textLink}`}>
            View all vehicles <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <section className={`bg-white ${pad}`}>
        <div className={`${container} grid gap-8 lg:grid-cols-12 lg:gap-16`}>
          <motion.div
            {...reveal()}
            className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start"
          >
            <Eyebrow>Why choose us</Eyebrow>
            <h2 className={h2}>Built around your business needs</h2>
            <p className={`mt-4 ${body}`}>
              Choosing a commercial vehicle is a business decision. We focus on
              making that decision easier with practical vehicle options, clear
              information and customer-focused support.
            </p>
            <Link to="/contact" className={`mt-4 ${textLink}`}>
              Talk to our team <ArrowRight size={15} />
            </Link>
          </motion.div>

          <ol className="border-t border-black/10 lg:col-span-7">
            {advantages.map((a, i) => (
              <motion.li
                key={a.title}
                {...reveal(i * 0.04)}
                className="grid grid-cols-[2.25rem_1fr] gap-3 border-b border-black/10 py-5 sm:grid-cols-[3rem_1fr] sm:py-7"
              >
                <span className="ab-head pt-1 text-sm font-bold text-[#d71920]">
                  {pad2(i)}
                </span>
                <div>
                  <h3 className="ab-head text-lg font-bold text-[#15171c] sm:text-xl">
                    {a.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-[#15171c]/65">
                    {a.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ HOW WE WORK ============ */}
      <section className={`bg-[#f4f5f7] ${pad} border-y border-black/10`}>
        <div className={container}>
          <motion.div {...reveal()} className="max-w-2xl">
            <Eyebrow>How we work</Eyebrow>
            <h2 className={h2}>A simple way to get moving</h2>
          </motion.div>

          {/* Mobile: vertical timeline · Desktop: 4 columns */}
          <ol className="mt-10 lg:mt-14 lg:grid lg:grid-cols-4 lg:gap-8">
            {steps.map((s, i) => (
              <motion.li
                key={s.title}
                {...reveal(i * 0.05)}
                className="relative pb-8 pl-11 last:pb-0 lg:border-t-2 lg:border-[#d71920]/30 lg:pb-0 lg:pl-0 lg:pt-6"
              >
                {/* timeline rail (mobile only) */}
                <span
                  aria-hidden="true"
                  className="absolute left-[15px] top-9 bottom-0 w-px bg-[#d71920]/30 last:hidden lg:hidden"
                />
                <span className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#d71920] text-[11px] font-bold text-white shadow-md shadow-[#d71920]/25 lg:static lg:h-auto lg:w-auto lg:bg-transparent lg:text-sm lg:text-[#d71920] lg:shadow-none">
                  {pad2(i)}
                </span>
                <h3 className="ab-head text-xl font-bold text-[#15171c] lg:mt-3 lg:text-2xl">
                  {s.title}
                </h3>
                <p className="mt-1.5 max-w-xs text-sm leading-6 text-[#15171c]/65">
                  {s.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ SELL CTA ============ */}
      <section className={`relative overflow-hidden bg-[#15171c] text-white ${pad}`}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 hidden h-full w-64 -skew-x-[28deg] bg-gradient-to-b from-[#d71920] to-[#b01017] opacity-90 sm:block"
        />
        <div className={`${container} relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16`}>
          <motion.div {...reveal()} className="max-w-2xl">
            <Eyebrow light>Sell with us</Eyebrow>
            <h2 className="ab-head mt-3 text-[1.6rem] font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.5rem]">
              Have a vehicle to sell?
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-white/75">
              Submit your vehicle details and let our team take the process
              forward.
            </p>
          </motion.div>
          <Link
            to="/sell-your-vehicle"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#d71920] px-7 text-sm font-semibold text-white shadow-lg shadow-[#d71920]/30 ring-1 ring-white/20 transition-colors hover:bg-[#b01017] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#15171c]"
          >
            Sell your vehicle <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ============ FINANCE ============ */}
      <section className={`bg-white ${pad} border-b border-black/10`}>
        <div className={`${container} flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16`}>
          <motion.div {...reveal()} className="max-w-2xl">
            <Eyebrow>Finance support</Eyebrow>
            <h2 className={h2}>Need finance for your vehicle?</h2>
            <p className={`mt-4 ${body}`}>
              Explore finance options and estimate your monthly EMI before
              making your decision. We work with lending partners to help find
              suitable financial solutions.
            </p>
          </motion.div>
          <Link to="/finance" className={`${outlineBtn} shrink-0 px-7`}>
            Explore finance <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="bg-[#f4f5f7] py-12 sm:py-16">
        <div className={container}>
          <div className="flex flex-col gap-6 rounded-2xl border border-black/10 bg-white p-6 shadow-sm sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-2xl">
              <h2 className="ab-head text-2xl font-extrabold leading-tight tracking-tight text-[#15171c] sm:text-3xl">
                Let&apos;s find the right vehicle for your business.
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#15171c]/65">
                Explore our available vehicles or speak with us about your next
                commercial vehicle requirement.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/vehicles" className={primaryBtn}>
                Browse vehicles <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className={outlineBtn}>
                Contact us
              </Link>
            </div>
          </div>
          <p className="mt-5 text-xs leading-5 text-[#15171c]/50">
            Finance availability and vehicle details are subject to individual
            eligibility and confirmation.
          </p>
        </div>
      </section>
    </main>
  );
}