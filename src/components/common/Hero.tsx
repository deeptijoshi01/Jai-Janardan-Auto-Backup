import { memo, useEffect, useState } from "react";
import {
  Search,
  ArrowRight,
  Truck,
  CarFront,
  ShieldCheck,
  BadgeIndianRupee,
  Headset,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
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
.hero-head { font-family: 'Archivo', 'Inter', system-ui, sans-serif; }
.hero-sans { font-family: 'Inter', system-ui, sans-serif; }
`;

const desktopHeroImage = "/images/hero-desktop-1a43e2d810.webp";
const mobileHeroImage = "/images/hero-mobile-a814227d05.webp";

const focusRingDark =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d71920]";

const redBtn =
  "bg-[#d71920] text-white shadow-lg shadow-[#d71920]/30 hover:bg-[#b01017]";

function Hero() {
  const navigate = useNavigate();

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

  return (
    <section className="hero-sans relative isolate flex items-center overflow-hidden bg-[#15171c] min-h-[100svh]">
      <style>{fontCss}</style>

      {/* Full-screen background image on every breakpoint.
          Mobile uses the portrait crop; desktop uses the wide image.
          Both now share the "image fills the hero" treatment so mobile matches desktop. */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center md:hidden"
        style={{ backgroundImage: `url(${mobileHeroImage})` }}
      />
      <div
        className="absolute inset-0 -z-20 hidden bg-cover bg-center md:block"
        style={{ backgroundImage: `url(${desktopHeroImage})` }}
      />

      {/* Left-to-right shade. Darker on mobile so text stays readable across the
          full narrow width; desktop keeps the lighter fade that lets the truck show on the right. */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(21,23,28,0.94)_0%,rgba(21,23,28,0.8)_45%,rgba(21,23,28,0.6)_100%)] md:bg-[linear-gradient(to_right,rgba(21,23,28,0.9)_0%,rgba(21,23,28,0.55)_45%,rgba(21,23,28,0)_100%)]" />

      {/* Soft red glow, top right */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(215,25,32,0.18),transparent_55%)]"
      />

      {/* Red corner accent, taken from the logo swoosh — shown on every breakpoint now,
          scaled down on small screens so it reads as a corner accent instead of a full bar. */}
      <div
        aria-hidden="true"
        className="absolute -right-12 top-0 -z-10 h-28 w-48 -skew-x-[28deg] bg-gradient-to-b from-[#d71920] to-[#b01017] opacity-90 sm:-right-24 sm:h-56 sm:w-[28rem]"
      />

      {/* Ambient glows */}
      <div
        aria-hidden="true"
        className="absolute -left-32 top-1/4 -z-10 h-72 w-72 rounded-full bg-[#d71920]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-1/4 -z-10 h-64 w-64 rounded-full bg-[#b01017]/25 blur-[140px]"
      />

      {/* Main content */}
      <div className="mx-auto flex w-full max-w-7xl px-4 pb-16 pt-[84px] sm:px-8 sm:pt-28 md:pb-12 md:pt-32 lg:px-12">
        <div className="flex max-w-3xl flex-1 flex-col md:block md:flex-none">
          {/* Top group: eyebrow, heading, text, trust highlights, search */}
          <div className="relative z-10">
            {/* Eyebrow */}
            <div className="mb-3 flex items-center gap-2.5 text-white/90 sm:mb-5 sm:gap-3">
              <span className="h-1 w-6 shrink-0 -skew-x-[28deg] bg-[#d71920] sm:w-8" />

              <span className="text-[12px] font-semibold tracking-wide sm:text-sm">
                Your Trusted Commercial Vehicle Partner
              </span>
            </div>

            {/* Main heading
                Solid colour (no gradient text) so the red line stays bright and
                never breaks into two lines on small phones. */}
            <h1 className="hero-head text-[clamp(1.6rem,7.6vw,2.4rem)] font-extrabold leading-[1.1] tracking-tight text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-[3.75rem]">
              Find the Right
              <span className="block whitespace-nowrap text-[#ff3d46]">
                Commercial Vehicle
              </span>
              for Your Business
            </h1>

            {/* Description */}
            <p className="mt-3 max-w-lg text-[14px] leading-6 text-white/85 sm:mt-4 sm:text-base sm:leading-7">
              Explore quality used trucks, tippers and commercial vehicles. Buy,
              sell or find the right vehicle for your next journey.
            </p>

            {/* Trust highlights — single horizontal row on every breakpoint,
                matching the desktop layout (was a 3-col bordered grid on mobile). */}
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-3 sm:mt-7 sm:gap-x-8">
              {TRUST.map(({ Icon, title, sub }) => (
                <li
                  key={title}
                  className="group flex items-center gap-2 text-left sm:gap-3"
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
            </ul>

            {/* Search card */}
            <div className="mt-3 max-w-[760px] rounded-2xl border border-white/10 bg-white/95 p-3 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:mt-4 sm:p-4">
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(Hero);