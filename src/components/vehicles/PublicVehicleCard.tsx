import { memo, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Fuel,
  Gauge,
  MapPin,
  Settings2,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import carImage from "../../assets/VehicleTypes/Toyota Innova Crysta Studio Showcase.webp";
import miniTruckImage from "../../assets/VehicleTypes/Mini Trucks.webp";
import pickupImage from "../../assets/VehicleTypes/Pickup Trucks.webp";
import tipperImage from "../../assets/VehicleTypes/Tippers.webp";
import trailerImage from "../../assets/VehicleTypes/Trailers.webp";
import mixerImage from "../../assets/VehicleTypes/Transit Mixers.webp";
import truckImage from "../../assets/VehicleTypes/Truck.webp";
import {
  getVehicleCategoryLabel,
  type Vehicle,
  type VehicleStatus,
} from "../../types/vehicle";
import { optimizeCloudinaryImageUrl } from "../../utils/optimizeImageUrl";

const categoryImages: Record<string, string> = {
  truck: truckImage,
  trailer: trailerImage,
  minitruck: miniTruckImage,
  pickuptruck: pickupImage,
  pickup: pickupImage,
  tipper: tipperImage,
  transitmixer: mixerImage,
  car: carImage,
  other: truckImage,
};

const normalize = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]/g, "").replace(/s$/, "");

const categoryImage = (category: string) =>
  categoryImages[normalize(category)] ?? truckImage;

const formatFullPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

/** ₹8.50 Lakh / ₹1.20 Cr for readability; small amounts stay as full ₹ figures. */
const formatPrice = (price: number) => {
  if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`;
  if (price >= 100000) return `₹${(price / 100000).toFixed(2)} Lakh`;
  return formatFullPrice(price);
};

const formatKilometers = (kilometers: number) =>
  `${kilometers.toLocaleString("en-IN")} km`;

const statusDots: Record<VehicleStatus, string> = {
  Available: "bg-emerald-500",
  Reserved: "bg-amber-500",
  Sold: "bg-neutral-400",
};

/* Gallery (dark overlay) controls */
const galleryButton =
  "flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:border-[#d71920] hover:bg-[#d71920] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";

/* Card image arrows: 36px visible, 44px touch area */
const cardArrowButton =
  "absolute top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#17171a] shadow-sm transition after:absolute after:-inset-1 hover:bg-[#17171a] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d71920]";

interface PublicVehicleCardProps {
  vehicle: Vehicle;
  showBestSellerBadge?: boolean;
  compact?: boolean;
  priority?: boolean;
}

const PublicVehicleCard = ({
  vehicle,
  showBestSellerBadge = false,
  compact = false,
  priority = false,
}: PublicVehicleCardProps) => {
  const [cardImageIndex, setCardImageIndex] = useState(0);
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);
  const swipeStartX = useRef<number | null>(null);
  const placeholder = categoryImage(vehicle.category);
  const galleryImages = vehicle.images?.filter((image) => image.url) ?? [];
  const imageUrls =
    galleryImages.length > 0
      ? galleryImages.map((image) => image.url)
      : [placeholder];
  const imageUrl = imageUrls[cardImageIndex] ?? imageUrls[0];
  const hasMultipleImages = imageUrls.length > 1;

  useEffect(() => {
    if (activeImageIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveImageIndex(null);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveImageIndex((index) =>
          index === null ? null : (index - 1 + imageUrls.length) % imageUrls.length
        );
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveImageIndex((index) =>
          index === null ? null : (index + 1) % imageUrls.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeImageIndex, imageUrls.length]);

  const showPreviousImage = () =>
    setActiveImageIndex((index) =>
      index === null ? null : (index - 1 + imageUrls.length) % imageUrls.length
    );

  const showNextImage = () =>
    setActiveImageIndex((index) =>
      index === null ? null : (index + 1) % imageUrls.length
    );

  const handleGallerySwipeEnd = (clientX: number) => {
    if (swipeStartX.current === null) return;
    const distance = clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(distance) < 45) return;
    if (distance > 0) showPreviousImage();
    else showNextImage();
  };

  const statusKey: VehicleStatus =
    vehicle.status in statusDots ? vehicle.status : "Available";

  // Tagline slot: description if present, otherwise year + brand/model.
  const tagline =
    vehicle.description?.trim() ||
    [vehicle.year, `${vehicle.brand} ${vehicle.model}`.trim()]
      .filter(Boolean)
      .join(" • ");

  return (
    <article
      className={`group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#e7e7ea] bg-white transition duration-200 hover:border-[#cfcfd4] ${
        compact
          ? "shadow-[0_1px_3px_rgba(23,23,26,0.06)] hover:shadow-[0_6px_16px_-8px_rgba(23,23,26,0.18)]"
          : "shadow-[0_2px_8px_rgba(23,23,26,0.05)] hover:shadow-[0_14px_30px_-16px_rgba(23,23,26,0.22)]"
      }`}
    >
      {/* ---------- Media ---------- */}
      <div
        className="relative aspect-[3/2] overflow-hidden border-b border-[#ededf0] bg-white"
      >
        <button
          type="button"
          onClick={() => setActiveImageIndex(cardImageIndex)}
          aria-label={`View vehicle image gallery for ${vehicle.title}`}
          className="absolute inset-0 flex h-full w-full items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#d71920]"
        >
          <img
            src={optimizeCloudinaryImageUrl(imageUrl, 800)}
            alt={`${vehicle.title} image ${cardImageIndex + 1}`}
            width={800}
            height={600}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={priority ? "high" : "auto"}
            className={`h-full w-full object-contain ${
              galleryImages.length > 0 ? "" : "p-5"
            }`}
            onError={(event) => {
              if (!event.currentTarget.dataset.originalSource) {
                event.currentTarget.dataset.originalSource = "true";
                event.currentTarget.src = imageUrl;
              } else if (!event.currentTarget.dataset.fallbackApplied) {
                event.currentTarget.dataset.fallbackApplied = "true";
                event.currentTarget.src = placeholder;
                event.currentTarget.className = "h-full w-full object-contain p-5";
              }
            }}
          />
        </button>

        {hasMultipleImages && (
          <>
            <button
              type="button"
              aria-label="Previous vehicle image"
              onClick={(event) => {
                event.stopPropagation();
                setCardImageIndex((index) => (index - 1 + imageUrls.length) % imageUrls.length);
              }}
              className={`${cardArrowButton} left-2 sm:left-3`}
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next vehicle image"
              onClick={(event) => {
                event.stopPropagation();
                setCardImageIndex((index) => (index + 1) % imageUrls.length);
              }}
              className={`${cardArrowButton} right-2 sm:right-3`}
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
            <span className="pointer-events-none absolute bottom-2 right-2 z-10 rounded-full bg-[#17171a]/80 px-2.5 py-1 text-[10px] font-semibold tabular-nums text-white backdrop-blur-sm sm:bottom-3 sm:right-3">
              {cardImageIndex + 1} / {imageUrls.length}
            </span>
          </>
        )}

        <span
          className={`pointer-events-none absolute inline-flex items-center gap-1.5 rounded-md border border-black/[0.06] bg-white/95 font-medium text-[#17171a] backdrop-blur-sm ${
            compact
              ? "right-2 top-2 px-2 py-1 text-[10px]"
              : "right-2.5 top-2.5 px-2.5 py-1 text-[11px] sm:right-3 sm:top-3 sm:text-xs"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${statusDots[statusKey]}`}
          />
          {vehicle.status}
        </span>
      </div>

      {activeImageIndex !== null &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${vehicle.title} image gallery`}
            onClick={() => setActiveImageIndex(null)}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0c0c0e]/95 px-3 pb-3 pt-16 backdrop-blur-sm sm:px-6 sm:pb-6 sm:pt-20"
          >
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setActiveImageIndex(null);
              }}
              aria-label="Close image preview"
              className={`${galleryButton} absolute right-3 top-3 z-20 sm:right-6 sm:top-5`}
            >
              <X size={24} />
            </button>
            <span className="absolute left-3 top-5 z-20 rounded-full bg-[#d71920] px-3 py-1 text-sm font-semibold tabular-nums text-white sm:left-6 sm:top-7">
              {activeImageIndex + 1} / {imageUrls.length}
            </span>
            <div
              className="relative flex min-h-0 w-full max-w-7xl flex-1 items-center justify-center"
              onClick={(event) => event.stopPropagation()}
              onPointerDown={(event) => {
                swipeStartX.current = event.clientX;
              }}
              onPointerUp={(event) => handleGallerySwipeEnd(event.clientX)}
              onPointerCancel={() => {
                swipeStartX.current = null;
              }}
            >
              {hasMultipleImages && (
                <button
                  type="button"
                  aria-label="Previous vehicle image"
                  onClick={showPreviousImage}
                  className={`${galleryButton} absolute left-0 z-10 sm:-left-4 sm:h-12 sm:w-12`}
                >
                  <ChevronLeft size={26} aria-hidden="true" />
                </button>
              )}
              <img
                src={optimizeCloudinaryImageUrl(
                  imageUrls[activeImageIndex],
                  1600
                )}
                alt={vehicle.title}
                width={1600}
                height={1200}
                decoding="async"
                onError={(event) => {
                  if (!event.currentTarget.dataset.originalSource) {
                    event.currentTarget.dataset.originalSource = "true";
                    event.currentTarget.src = imageUrls[activeImageIndex];
                  } else if (!event.currentTarget.dataset.fallbackApplied) {
                    event.currentTarget.dataset.fallbackApplied = "true";
                    event.currentTarget.src = placeholder;
                  }
                }}
                className="max-h-full max-w-[calc(100%-5.5rem)] select-none object-contain sm:max-w-[calc(100%-8rem)]"
                draggable={false}
              />
              {hasMultipleImages && (
                <button
                  type="button"
                  aria-label="Next vehicle image"
                  onClick={showNextImage}
                  className={`${galleryButton} absolute right-0 z-10 sm:-right-4 sm:h-12 sm:w-12`}
                >
                  <ChevronRight size={26} aria-hidden="true" />
                </button>
              )}
            </div>
            {hasMultipleImages && (
              <div
                className="mt-3 flex max-w-full gap-2 overflow-x-auto p-1 sm:mt-4 sm:gap-3"
                onClick={(event) => event.stopPropagation()}
                aria-label="Vehicle image thumbnails"
              >
                {imageUrls.map((url, index) => (
                  <button
                    key={`${url}-${index}`}
                    type="button"
                    aria-label={`Show image ${index + 1}`}
                    aria-current={activeImageIndex === index ? "true" : undefined}
                    onClick={() => setActiveImageIndex(index)}
                    className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border bg-[#1b1b1f] transition sm:h-16 sm:w-24 ${
                      activeImageIndex === index
                        ? "border-[#d71920] ring-2 ring-[#d71920]/60"
                        : "border-white/20 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={optimizeCloudinaryImageUrl(url, 240)}
                      alt=""
                      width={240}
                      height={180}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain p-1"
                      onError={(event) => {
                        if (!event.currentTarget.dataset.originalSource) {
                          event.currentTarget.dataset.originalSource = "true";
                          event.currentTarget.src = url;
                        } else if (!event.currentTarget.dataset.fallbackApplied) {
                          event.currentTarget.dataset.fallbackApplied = "true";
                          event.currentTarget.src = placeholder;
                        }
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>,
          document.body
        )}

      {/* ---------- Body ---------- */}
      <div className={`flex flex-1 flex-col ${compact ? "p-3 sm:p-4" : "p-4 sm:p-5"}`}>
        {/* Category, with a quiet text tag for best sellers */}
        <div className="flex min-h-[1.375rem] min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-1">
          <p
            className={`min-w-0 truncate font-semibold uppercase text-[#6b6f78] ${
              compact
                ? "text-[10px] tracking-[0.12em]"
                : "text-[11px] tracking-[0.14em]"
            }`}
          >
            {getVehicleCategoryLabel(vehicle)}
          </p>
          {showBestSellerBadge && (
            <span
              className={`shrink-0 whitespace-nowrap rounded bg-[#d71920]/[0.07] font-semibold uppercase tracking-[0.08em] text-[#b5141a] ${
                compact
                  ? "px-1.5 py-0.5 text-[9px]"
                  : "px-2 py-1 text-[10px]"
              }`}
            >
              Best Seller
            </span>
          )}
        </div>

        <h3
          className={`line-clamp-1 font-bold tracking-tight text-[#17171a] ${
            compact
              ? "mt-1.5 text-base leading-snug"
              : "mt-2 text-lg leading-snug sm:text-xl"
          }`}
        >
          {vehicle.title}
        </h3>
        <p
          className={`mt-1 line-clamp-1 text-[#6b6f78] ${
            compact ? "min-h-[1rem] text-xs" : "min-h-[1.25rem] text-sm"
          }`}
        >
          {tagline}
        </p>

        {/* Specs: 2 x 2, one per row on very narrow cards */}
        <ul
          className={`flex flex-wrap border-t border-[#ededf0] ${
            compact ? "mt-3 gap-x-2 gap-y-2 pt-3" : "mt-4 gap-x-2 gap-y-3 pt-4"
          }`}
        >
          <Spec
            icon={Gauge}
            value={formatKilometers(vehicle.kilometers)}
            compact={compact}
          />
          <Spec icon={Fuel} value={vehicle.fuelType} compact={compact} />
          <Spec
            icon={Settings2}
            value={vehicle.transmission}
            compact={compact}
          />
          <Spec icon={MapPin} value={vehicle.location} compact={compact} />
        </ul>

        {/* Price + CTA pinned to the bottom so every card aligns.
            The button wraps to full width when the card is narrow. */}
        <div className={`mt-auto ${compact ? "pt-3" : "pt-4"}`}>
          <div
            className={`flex flex-wrap items-end justify-between border-t border-[#ededf0] ${
              compact ? "gap-x-2 gap-y-2.5 pt-3" : "gap-3 pt-4"
            }`}
          >
            <div className="shrink-0">
              <p
                className={`whitespace-nowrap font-semibold uppercase text-[#80848d] ${
                  compact
                    ? "text-[9px] tracking-[0.12em]"
                    : "text-[10px] tracking-[0.14em]"
                }`}
              >
                Asking price
              </p>
              <p
                title={formatFullPrice(vehicle.price)}
                className={`mt-1 whitespace-nowrap font-bold leading-none tracking-tight text-[#17171a] ${
                  compact ? "text-lg sm:text-xl" : "text-2xl"
                }`}
              >
                {formatPrice(vehicle.price)}
              </p>
            </div>

            <Link
              to={`/vehicles/${vehicle._id}`}
              className={`inline-flex h-11 shrink-0 grow items-center justify-center gap-1.5 whitespace-nowrap rounded-lg font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d71920] active:scale-[0.98] ${
                compact
                  ? "basis-[7rem] border border-[#dcdce0] bg-white px-3 text-xs text-[#17171a] hover:border-[#17171a]"
                  : "basis-[9rem] bg-[#17171a] px-4 text-sm text-white hover:bg-[#d71920]"
              }`}
            >
              View Details
              <ArrowRight
                size={compact ? 13 : 16}
                className="transition group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

const Spec = ({
  icon: Icon,
  value,
  compact = false,
}: {
  icon: LucideIcon;
  value: string;
  compact?: boolean;
}) => (
  <li
    className={`flex min-w-[6rem] flex-[1_1_calc(50%-0.25rem)] items-center text-[#45474e] ${
      compact
        ? "gap-1.5 text-[11px]"
        : "gap-2 text-[13px]"
    }`}
  >
    <Icon
      size={compact ? 13 : 15}
      strokeWidth={1.8}
      className="shrink-0 text-[#9a9da5]"
      aria-hidden="true"
    />
    <span className="truncate">{value}</span>
  </li>
);

export default memo(PublicVehicleCard);