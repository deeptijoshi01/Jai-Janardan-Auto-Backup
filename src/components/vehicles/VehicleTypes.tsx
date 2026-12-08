import { memo, useEffect, useRef } from "react";

import miniTruckImg from "../../assets/VehicleTypes/Mini Trucks.webp";
import pickupTruckImg from "../../assets/VehicleTypes/Pickup Trucks.webp";
import tipperImg from "../../assets/VehicleTypes/Tippers.webp";
import carImg from "../../assets/VehicleTypes/Toyota Innova Crysta Studio Showcase.webp";
import trailerImg from "../../assets/VehicleTypes/Trailers.webp";
import transitMixerImg from "../../assets/VehicleTypes/Transit Mixers.webp";
import truckImg from "../../assets/VehicleTypes/Truck.webp";

/* Palette (from logo): red #d71920, red dark #b01017, black #15171c, white #ffffff, grey #f4f5f7 */

const fontCss = `
.vt-sans {
  font-family: 'Inter', system-ui, sans-serif;
}

.vt-head {
  font-family: 'Archivo', 'Inter', system-ui, sans-serif;
}

.vt-scroll {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.vt-scroll::-webkit-scrollbar {
  display: none;
}
`;

type VehicleCategory = {
  id: string;
  name: string;
  image: string;
};

const vehicleCategories: VehicleCategory[] = [
  {
    id: "mini-trucks",
    name: "Mini Trucks",
    image: miniTruckImg,
  },
  {
    id: "pickup-trucks",
    name: "Pickup Trucks",
    image: pickupTruckImg,
  },
  {
    id: "tippers",
    name: "Tippers",
    image: tipperImg,
  },
  {
    id: "cars",
    name: "Cars",
    image: carImg,
  },
  {
    id: "trailers",
    name: "Trailers",
    image: trailerImg,
  },
  {
    id: "transit-mixers",
    name: "Transit Mixers",
    image: transitMixerImg,
  },
  {
    id: "trucks",
    name: "Trucks",
    image: truckImg,
  },
];

function VehicleTypes() {
  const categoryScrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = categoryScrollerRef.current;
    if (!scroller) return;

    const images = scroller.querySelectorAll<HTMLImageElement>("img[data-src]");
    if (!("IntersectionObserver" in window)) {
      images.forEach((image) => {
        const source = image.dataset.src;
        if (source) image.src = source;
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || !(entry.target instanceof HTMLImageElement)) {
            return;
          }

          const source = entry.target.dataset.src;
          if (source) entry.target.src = source;
          entry.target.removeAttribute("data-src");
          currentObserver.unobserve(entry.target);
        });
      },
      { root: scroller, rootMargin: "0px 160px" }
    );

    images.forEach((image) => observer.observe(image));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="vt-sans relative overflow-hidden bg-[#f4f5f7] py-10 sm:py-12 lg:py-16">
      <style>{fontCss}</style>

      <div className="mx-auto max-w-[1450px] px-4 sm:px-6 lg:px-10">
        {/* =========================================================
            HEADER
        ========================================================= */}
        <div className="mb-6 flex items-end justify-between sm:mb-8">
          <div>
            {/* Small eyebrow */}
            <div className="mb-2 flex items-center gap-2.5">
              <span className="h-1 w-8 -skew-x-[28deg] bg-[#d71920]" />

              <span className="text-xs font-semibold tracking-wide text-[#15171c]/65 sm:text-sm">
                Explore our range
              </span>
            </div>

            {/* Main heading */}
            <h2 className="vt-head text-[1.75rem] font-extrabold leading-[1.1] tracking-tight text-[#15171c] sm:text-[2rem] lg:text-[2.35rem]">
              Vehicle Categories
            </h2>
          </div>

          {/* Decorative navigation controls
              Visual only — no functionality changed */}
          <div className="hidden items-center gap-2 sm:flex" aria-hidden="true">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white text-base text-[#15171c]">
              ←
            </span>

            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d71920] text-base font-semibold text-white shadow-md shadow-[#d71920]/30">
              →
            </span>
          </div>
        </div>

        {/* =========================================================
            CATEGORY CARDS
        ========================================================= */}
        <div
          ref={categoryScrollerRef}
          className="vt-scroll -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-7 lg:gap-4 lg:overflow-visible lg:pb-0"
        >
          {vehicleCategories.map((category) => (
            <div
              key={category.id}
              className="group relative flex min-w-[152px] flex-1 snap-start flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_2px_10px_rgba(21,23,28,0.05)] transition-all duration-300 hover:border-[#d71920] hover:shadow-[0_14px_30px_-12px_rgba(215,25,32,0.35)] sm:min-w-[170px] lg:min-w-0"
            >
              {/* =====================================================
                  IMAGE
              ===================================================== */}
              <div className="relative h-[112px] w-full overflow-hidden bg-[#eceef1] sm:h-[124px] lg:h-[126px]">
                <img
                  data-src={category.image}
                  alt={category.name}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />

                {/* Soft image overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/[0.10] via-transparent to-transparent" />

                {/* Red accent bar */}
                <span className="absolute left-0 top-3 h-[4px] w-7 rounded-r-full bg-[#d71920] transition-all duration-300 group-hover:w-12" />
              </div>

              {/* =====================================================
                  CATEGORY FOOTER
              ===================================================== */}
              <div className="relative flex min-h-[54px] items-center justify-between gap-2 border-t border-black/10 bg-white px-3.5 py-3">
                <span className="vt-head min-w-0 truncate text-[14px] font-bold leading-tight text-[#15171c] transition-colors duration-300 group-hover:text-[#d71920] sm:text-[15px]">
                  {category.name}
                </span>

                {/* Circular arrow — visual only */}
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-black/15 bg-white text-[13px] font-medium text-[#15171c] transition-all duration-300 group-hover:border-[#d71920] group-hover:bg-[#d71920] group-hover:text-white"
                >
                  →
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* =========================================================
            BOTTOM ACCENT
        ========================================================= */}
        <div className="mt-6 flex items-center justify-center sm:mt-8">
          <span className="h-px w-10 bg-black/15" />
          <span className="mx-2 h-1.5 w-1.5 rotate-45 bg-[#d71920]" />
          <span className="h-px w-10 bg-black/15" />
        </div>
      </div>
    </section>
  );
}

export default memo(VehicleTypes);