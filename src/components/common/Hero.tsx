import { useEffect, useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  Search,
  ArrowRight,
  Truck,
  CarFront,
  Tag,
  ShieldCheck,
  BadgeIndianRupee,
  Headset,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroBg from "../../assets/heo-bg.png";
import { fetchCategories } from "../../services/categoryBrandApi";
import type { Category } from "../../types/categoryBrand";

/* Palette (from logo): red #d71920, red dark #b01017, black #15171c, white #ffffff, grey #f4f5f7 */

const TRUST = [
  {
    Icon: ShieldCheck,
    title: "Verified Documents",
    sub: "Safe & Secure Deals",
  },
  {
    Icon: BadgeIndianRupee,
    title: "Finance Support",
    sub: "Easy Loan Assistance",
  },
  {
    Icon: Headset,
    title: "Expert Guidance",
    sub: "From Selection to Sale",
  },
];

const fontCss = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800;900&family=Inter:wght@400;500;600;700&display=swap');
.hero-head { font-family: 'Archivo', 'Inter', system-ui, sans-serif; }
.hero-sans { font-family: 'Inter', system-ui, sans-serif; }
`;

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

const focusRingDark =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d71920]";

const redBtn =
  "bg-[#d71920] text-white shadow-lg shadow-[#d71920]/30 hover:bg-[#b01017]";

export default function Hero() {
  const navigate = useNavigate();
  const reduce = useReducedMotion();

  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    let isMounted = true;
    fetchCategories()
      .then((result) => {
        if (isMounted) setCategories(result);
      })
      .catch((error: unknown) => {
        console.error("Hero category API error:", error);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const handleSearch = () => {
    const params = new URLSearchParams();

    if (keyword.trim()) {
      params.set("search", keyword.trim());
    }

    if (category) {
      params.set("category", category);
    }

    navigate(`/vehicles?${params.toString()}`);
  };

  // Explicit Variants typing fixes the Framer Motion TypeScript error.
  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduce ? 0 : 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const item: Variants = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduce ? 0 : 0.7,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="hero-sans relative isolate flex min-h-[max(100svh,1080px)] items-stretch overflow-hidden bg-[#15171c] md:min-h-[100svh] md:items-center">
      <style>{fontCss}</style>

      {/* Background image: one continuous picture behind the whole hero */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-[62%_center] md:bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />

      {/* Overlay
          Mobile: dark behind the text at the top, clear in the middle so the
          truck shows, dark again at the bottom behind search, buttons and trust.
          Desktop: left-to-right shade for readable text. */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(21,23,28,0.92)_0%,rgba(21,23,28,0.78)_22%,rgba(21,23,28,0.05)_38%,rgba(21,23,28,0.05)_50%,rgba(21,23,28,0.72)_66%,rgba(21,23,28,0.9)_100%)] md:bg-[linear-gradient(to_right,rgba(21,23,28,0.9)_0%,rgba(21,23,28,0.55)_45%,rgba(21,23,28,0)_100%)]" />

      {/* Soft red glow, top right */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(215,25,32,0.18),transparent_55%)]"
      />

      {/* Red corner accent, taken from the logo swoosh */}
      <div
        aria-hidden="true"
        className="absolute -right-24 top-0 -z-10 hidden h-56 w-[28rem] -skew-x-[28deg] bg-gradient-to-b from-[#d71920] to-[#b01017] opacity-90 md:block"
      />

      {/* Ambient glows (desktop only) */}
      <div
        aria-hidden="true"
        className="absolute -left-32 top-1/4 -z-10 hidden h-72 w-72 rounded-full bg-[#d71920]/20 blur-[120px] md:block"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-1/4 -z-10 hidden h-64 w-64 rounded-full bg-[#b01017]/25 blur-[140px] md:block"
      />

      {/* Main content */}
      <div className="mx-auto flex w-full max-w-7xl px-4 pb-20 pt-24 sm:px-8 sm:pt-28 md:pb-12 md:pt-32 lg:px-12">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex max-w-3xl flex-1 flex-col justify-between md:block md:flex-none"
        >
          {/* Top group: eyebrow, heading, text */}
          <div>
          {/* Eyebrow */}
          <motion.div
            variants={item}
            className="mb-3 flex items-center gap-2.5 text-white/90 sm:mb-5 sm:gap-3"
          >
            <span className="h-1 w-6 shrink-0 -skew-x-[28deg] bg-[#d71920] sm:w-8" />

            <span className="text-[12px] font-semibold tracking-wide sm:text-sm">
              Your Trusted Commercial Vehicle Partner
            </span>
          </motion.div>

          {/* Main heading
              Solid colour (no gradient text) so the red line stays bright and
              never breaks into two lines on small phones. */}
          <motion.h1
            variants={item}
            className="hero-head text-[clamp(1.6rem,7.6vw,2.4rem)] font-extrabold leading-[1.1] tracking-tight text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-[3.75rem]"
          >
            Find the Right
            <span className="block whitespace-nowrap text-[#ff3d46]">
              Commercial Vehicle
            </span>
            for Your Business
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={item}
            className="mt-3 max-w-lg text-[14px] leading-6 text-white/85 sm:mt-4 sm:text-base sm:leading-7"
          >
            Explore quality used trucks, tippers and commercial vehicles. Buy,
            sell or find the right vehicle for your next journey.
          </motion.p>


          </div>

          {/* Bottom group: search + buttons + trust (sits at the bottom on mobile so the truck shows between) */}
          <div>
          {/* Search card */}
          <motion.div
            variants={item}
            className="mt-5 max-w-[760px] rounded-2xl border border-white/10 bg-white/95 p-3 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:mt-7 sm:p-4"
          >
            <label htmlFor="hero-search" className="sr-only">
              Search by vehicle name, brand or model
            </label>

            <div className="flex items-center gap-2.5 rounded-xl border border-black/10 bg-[#f4f5f7] px-3 transition focus-within:border-[#d71920] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#d71920]/15 sm:gap-3 sm:px-4">
              <Search
                size={18}
                className="shrink-0 text-[#d71920]"
                aria-hidden
              />

              <input
                id="hero-search"
                type="text"
                inputMode="search"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSearch();
                }}
                placeholder="Search vehicle, brand or model..."
                className="h-11 w-full min-w-0 bg-transparent text-base text-[#15171c] outline-none placeholder:text-[14px] placeholder:text-[#15171c]/45 sm:h-12 sm:placeholder:text-base"
              />
            </div>

            {/* Category selection and search button */}
            <div className="mt-2.5 flex flex-col gap-2.5 sm:mt-3 sm:gap-3 md:flex-row md:items-center md:justify-between">
              <div
                role="group"
                aria-label="Vehicle category"
                className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-0.5 md:mx-0 md:px-0 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {categories.map((cat) => {
                  const active = category === cat.type;
                  const Icon = cat.type === "cars" ? CarFront : Truck;

                  return (
                    <button
                      key={cat._id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCategory(active ? "" : cat.type)}
                      className={`flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 text-[13px] font-semibold transition sm:h-11 sm:gap-2 sm:px-4 sm:text-sm ${focusRingDark} ${
                        active
                          ? "border-[#d71920] bg-[#d71920] text-white shadow-md shadow-[#d71920]/25"
                          : "border-black/15 bg-white text-[#15171c] hover:border-[#d71920] hover:text-[#d71920]"
                      }`}
                    >
                      <Icon size={16} aria-hidden />
                      {cat.name}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleSearch}
                className={`group flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl px-7 text-[15px] font-semibold transition active:scale-[0.98] sm:h-12 sm:text-base md:w-auto ${redBtn} ${focusRingDark}`}
              >
                Search Vehicles
                <ArrowRight
                  size={18}
                  aria-hidden
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </button>
            </div>
          </motion.div>

          {/* Action buttons */}
          <motion.div
            variants={item}
            className="mt-3 grid grid-cols-2 gap-2.5 sm:mt-5 sm:flex sm:gap-4"
          >
            <button
              type="button"
              onClick={() => navigate("/vehicles")}
              className={`group flex h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2 text-[13px] font-semibold transition active:scale-[0.98] sm:h-12 sm:gap-2 sm:px-7 sm:text-base ${redBtn} ${focusRing}`}
            >
              <Truck size={16} aria-hidden />
              Explore Vehicles
            </button>

            <button
              type="button"
              onClick={() => navigate("/sell-your-vehicle")}
              className={`group flex h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-white/70 bg-white/10 px-2 text-[13px] font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#15171c] sm:h-12 sm:gap-2 sm:px-7 sm:text-base ${focusRing}`}
            >
              <Tag
                size={16}
                aria-hidden
                className="transition-transform duration-200 group-hover:scale-110"
              />
              Sell Your Vehicle
            </button>
          </motion.div>

          {/* Trust highlights */}
          <motion.ul
            variants={item}
            className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl border border-white/15 bg-white/10 px-2 py-2.5 backdrop-blur-md sm:mt-7 sm:flex sm:flex-wrap sm:gap-x-8 sm:gap-y-3 sm:rounded-2xl sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none"
          >
            {TRUST.map(({ Icon, title, sub }) => (
              <li
                key={title}
                className="group flex flex-col items-center gap-1.5 text-center sm:flex-row sm:gap-3 sm:text-left"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#d71920] to-[#b01017] shadow-md shadow-[#d71920]/30 transition-transform duration-200 group-hover:scale-105 sm:h-10 sm:w-10">
                  <Icon size={16} className="text-white" aria-hidden />
                </span>

                <span className="leading-tight">
                  <span className="block text-[11px] font-semibold text-white sm:text-sm">
                    {title}
                  </span>

                  <span className="mt-0.5 block text-[10px] text-white/70 sm:text-xs">
                    {sub}
                  </span>
                </span>
              </li>
            ))}
          </motion.ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}