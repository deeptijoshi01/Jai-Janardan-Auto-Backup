import { memo, type ReactNode } from "react";

import {
  BadgeCheck,
  Handshake,
  Headset,
  IndianRupee,
  ArrowRight,
  Search,
  ClipboardCheck,
  PhoneCall,
  KeyRound,
  SlidersHorizontal,
  Zap,
  UserCheck,
  type LucideIcon,
} from "lucide-react";

// File location: src/components/home/WhyChooseAndHowItWorks.tsx
// Images: src/assets/why_to_choose/sell.webp, finance.webp

import sellImage from "../../assets/why_to_choose/sell.webp";
import financeImage from "../../assets/why_to_choose/finance.webp";

type FeatureItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

type PerkItem = {
  label: string;
  icon: LucideIcon;
};

const whyChooseItems: FeatureItem[] = [
  {
    title: "Verified Vehicles",
    description: "Carefully inspected vehicles for confident buying.",
    icon: BadgeCheck,
  },
  {
    title: "Transparent Pricing",
    description: "Clear and competitive vehicle pricing.",
    icon: IndianRupee,
  },
  {
    title: "Expert Guidance",
    description: "Professional assistance from selection to purchase.",
    icon: Headset,
  },
  {
    title: "Trusted Dealership",
    description: "Reliable support for buying and selling vehicles.",
    icon: Handshake,
  },
];

const buyingSteps: FeatureItem[] = [
  {
    title: "Explore",
    description: "Find the right vehicle for your business.",
    icon: Search,
  },
  {
    title: "Inspect",
    description: "Review details, specifications and images.",
    icon: ClipboardCheck,
  },
  {
    title: "Connect",
    description: "Speak with our team and get the information you need.",
    icon: PhoneCall,
  },
  {
    title: "Drive Away",
    description: "Complete the deal with confidence.",
    icon: KeyRound,
  },
];

const financePerks: PerkItem[] = [
  { label: "Flexible Options", icon: SlidersHorizontal },
  { label: "Quick Processing", icon: Zap },
  { label: "Expert Assistance", icon: UserCheck },
];

/* ---------- Shared banner styles ---------- */

const bannerClass =
  "group relative isolate flex overflow-hidden rounded-2xl bg-[#111113] shadow-[0_18px_40px_-18px_rgba(17,17,19,0.55)] sm:min-h-[320px] sm:rounded-3xl";

const bannerImageClass =
  "absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center] transition duration-700 group-hover:scale-105";

const bannerOverlayClass =
  "absolute inset-0 -z-10 bg-gradient-to-t from-[#111113] via-[#111113]/80 to-[#111113]/10 sm:bg-gradient-to-r sm:from-[#111113] sm:via-[#111113]/80 sm:to-transparent";

/* Slanted red corner, same shape as the home page hero */
const bannerCornerClass =
  "pointer-events-none absolute right-0 top-0 h-14 w-28 bg-[#d71920]/95 [clip-path:polygon(35%_0,100%_0,100%_100%,0_100%)] sm:h-16 sm:w-36";

const bannerButtonClass =
  "mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#d71920] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_24px_-10px_rgba(215,25,32,0.9)] transition hover:bg-[#b5141a] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#111113] active:scale-[0.98] sm:mt-6 sm:w-auto";

/* ---------- Reusable section heading ---------- */

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle: string;
  children?: ReactNode;
};

function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  children,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
      <div className="min-w-0">
        {/* red dash + label, same as the home page hero */}
        <div className="flex items-center gap-3">
          <span
            className="h-[3px] w-8 shrink-0 rounded-full bg-[#d71920]"
            aria-hidden="true"
          />

          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#d71920]">
            {eyebrow}
          </span>
        </div>

        <h2 className="mt-3 text-[1.65rem] font-extrabold leading-[1.15] tracking-tight text-[#17171a] sm:text-4xl">
          {title} <span className="text-[#d71920]">{highlight}</span>
        </h2>

        <p className="mt-2.5 max-w-xl text-sm leading-6 text-[#62666f] sm:text-[15px]">
          {subtitle}
        </p>
      </div>

      {children}
    </div>
  );
}

function WhyChooseAndHowItWorks() {
  return (
    <section className="relative overflow-hidden bg-[#f7f7f8] py-12 sm:py-16 lg:py-20 [content-visibility:auto] [contain-intrinsic-size:auto_1900px] lg:[contain-intrinsic-size:auto_1500px]">
      <div className="relative mx-auto max-w-7xl space-y-14 px-4 sm:space-y-20 sm:px-6 lg:space-y-24 lg:px-10">

        {/* ================= WHY CHOOSE ================= */}

        <div>
          <SectionHeading
            eyebrow="Our advantage"
            title="Why Choose"
            highlight="Jai Janardan Auto?"
            subtitle="More than just a marketplace — we are your long-term business partner."
          >
            {/* pill on mobile, large figure on bigger screens */}
            <div className="flex shrink-0 items-center gap-2 rounded-full bg-[#17171a] px-4 py-2 sm:block sm:rounded-none sm:bg-transparent sm:p-0 sm:text-right">
              <p className="text-lg font-extrabold leading-none text-[#ff3b47] sm:text-5xl sm:text-[#d71920]">
                10+
              </p>

              <p className="text-xs font-semibold text-white sm:mt-1.5 sm:text-[#17171a]">
                Years of Trust
              </p>

              <span
                className="mt-2 hidden h-[3px] w-full rounded-full bg-[#d71920] sm:block"
                aria-hidden="true"
              />
            </div>
          </SectionHeading>

          <div className="mt-7 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {whyChooseItems.map(
              ({ title, description, icon: Icon }) => (
                <article
                  key={title}
                  className="group relative flex items-start gap-4 overflow-hidden rounded-2xl border border-[#e7e7ea] bg-white p-4 shadow-[0_6px_20px_-8px_rgba(23,23,26,0.12)] transition duration-300 hover:-translate-y-1 hover:border-[#d71920]/40 hover:shadow-[0_18px_36px_-14px_rgba(23,23,26,0.22)] sm:p-5 lg:flex-col lg:p-6"
                >
                  {/* red accent: left edge on mobile, top edge on desktop */}
                  <span
                    className="absolute inset-y-0 left-0 w-1 bg-[#d71920] lg:inset-x-0 lg:bottom-auto lg:h-1 lg:w-auto"
                    aria-hidden="true"
                  />

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#d71920] text-white shadow-[0_10px_20px_-8px_rgba(215,25,32,0.7)] transition group-hover:scale-105">
                    <Icon
                      size={22}
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-[15px] font-bold text-[#17171a] sm:text-base">
                      {title}
                    </h3>

                    <p className="mt-1 text-[13px] leading-5 text-[#6b6f78]">
                      {description}
                    </p>
                  </div>
                </article>
              )
            )}
          </div>
        </div>

        {/* ================= HOW IT WORKS ================= */}

        <div id="how-it-works">
          <SectionHeading
            eyebrow="How it works"
            title="Buying a Vehicle"
            highlight="Made Simple"
            subtitle="A hassle-free process from search to ownership."
          />

          <ol className="relative mt-8 space-y-6 before:absolute before:bottom-8 before:left-[27px] before:top-8 before:w-0.5 before:bg-gradient-to-b before:from-[#d71920] before:to-[#d71920]/15 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 sm:space-y-0 sm:before:hidden lg:grid-cols-4 lg:gap-x-4">
            {buyingSteps.map(
              ({ title, description, icon: Icon }, index) => (
                <li
                  key={title}
                  className="relative flex items-start gap-4 lg:pr-8"
                >
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#d71920] bg-white text-[#d71920] shadow-[0_0_0_5px_#f7f7f8]">
                    <Icon
                      size={23}
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />

                    <span className="absolute -right-1.5 -top-1.5 flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#17171a] text-[11px] font-bold text-white ring-2 ring-[#f7f7f8]">
                      {index + 1}
                    </span>
                  </div>

                  <div className="min-w-0 pt-1">
                    <h3 className="text-base font-bold text-[#17171a]">
                      {title}
                    </h3>

                    <p className="mt-1 max-w-[15rem] text-[13px] leading-5 text-[#6b6f78]">
                      {description}
                    </p>
                  </div>

                  {index !== buyingSteps.length - 1 && (
                    <ArrowRight
                      size={16}
                      className="absolute right-2 top-5 hidden text-[#d71920] lg:block"
                      aria-hidden="true"
                    />
                  )}
                </li>
              )
            )}
          </ol>
        </div>

        {/* ================= CTA BANNERS ================= */}

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">

          {/* ---- Sell ---- */}

          <article id="sell" className={`${bannerClass} min-h-[380px]`}>
            <img
              src={sellImage}
              alt=""
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              className={bannerImageClass}
            />

            <div className={bannerOverlayClass} aria-hidden="true" />
            <span className={bannerCornerClass} aria-hidden="true" />

            <div className="mt-auto flex w-full flex-col items-start p-5 sm:my-auto sm:max-w-sm sm:p-8 lg:p-10">
              <h3 className="text-[1.75rem] font-extrabold leading-[1.15] tracking-tight text-white sm:text-[2rem]">
                Have a Vehicle
                <br />
                <span className="text-[#ff3b47]">to Sell?</span>
              </h3>

              <p className="mt-3 max-w-xs text-sm leading-6 text-white/80">
                Get your vehicle in front of serious buyers through Jai
                Janardan Auto.
              </p>

              <a href="/sell-your-vehicle" className={bannerButtonClass}>
                Sell Your Vehicle
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* ---- Finance ---- */}

          <article id="finance" className={`${bannerClass} min-h-[420px]`}>
            <img
              src={financeImage}
              alt=""
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              className={bannerImageClass}
            />

            <div className={bannerOverlayClass} aria-hidden="true" />
            <span className={bannerCornerClass} aria-hidden="true" />

            <div className="mt-auto flex w-full flex-col items-start p-5 sm:my-auto sm:max-w-md sm:p-8 lg:p-10">
              <h3 className="text-[1.75rem] font-extrabold leading-[1.15] tracking-tight text-white sm:text-[2rem]">
                Need Finance
                <br />
                <span className="text-[#ff3b47]">for Your Vehicle?</span>
              </h3>

              <p className="mt-3 max-w-xs text-sm leading-6 text-white/80">
                Easy financing support to help you move forward.
              </p>

              <a href="/finance" className={bannerButtonClass}>
                Explore Finance
                <ArrowRight size={16} aria-hidden="true" />
              </a>

              <ul className="mt-5 flex w-full flex-wrap gap-x-5 gap-y-2 border-t border-white/15 pt-4 sm:mt-6">
                {financePerks.map(({ label, icon: Icon }) => (
                  <li
                    key={label}
                    className="flex items-center gap-2 text-xs font-medium text-white/85"
                  >
                    <Icon
                      size={14}
                      className="text-[#ff3b47]"
                      aria-hidden="true"
                    />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default memo(WhyChooseAndHowItWorks);