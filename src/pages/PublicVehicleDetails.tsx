import { useCallback, useEffect, useState } from "react";

import {
  AlertCircle,
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Fuel,
  Gauge,
  MapPin,
  Settings2,
  ShieldCheck,
  Truck,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import { Link, useParams } from "react-router-dom";

import {
  getVehicleCategoryLabel,
  type Vehicle,
  type VehicleStatus,
} from "../types/vehicle";
import { API_BASE_URL } from "../config/api";
import { optimizeCloudinaryImageUrl } from "../utils/optimizeImageUrl";

interface VehicleResponse {
  success: boolean;
  message?: string;
  vehicle: Vehicle;
}

const API_URL = `${API_BASE_URL}/vehicles`;

const marketFont = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap');

.public-detail-sans {
  font-family: 'Inter', system-ui, sans-serif;
}

.public-detail-head {
  font-family: 'Archivo', 'Inter', system-ui, sans-serif;
}

.public-detail-noscroll {
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.public-detail-noscroll::-webkit-scrollbar {
  display: none;
}
`;

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

const cardShadow =
  "shadow-[0_2px_8px_rgba(23,23,26,0.05)]";

const statusStyles: Record<VehicleStatus, string> = {
  Available:
    "border-emerald-200 bg-emerald-50 text-emerald-800",
  Reserved:
    "border-amber-200 bg-amber-50 text-amber-800",
  Sold:
    "border-neutral-200 bg-neutral-100 text-neutral-600",
};

const statusDots: Record<VehicleStatus, string> = {
  Available: "bg-emerald-500",
  Reserved: "bg-amber-500",
  Sold: "bg-neutral-400",
};

/* ------------------------------------------------------------------ */
/* Page                                                               */
/* ------------------------------------------------------------------ */

const PublicVehicleDetails = () => {
  const { vehicleId } = useParams();

  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadVehicle = useCallback(async () => {
    if (!vehicleId) {
      setError("The vehicle could not be identified.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${vehicleId}`, {
        cache: "no-store",
      });

      const data = (await response.json()) as VehicleResponse;

      if (!response.ok || !data.success || !data.vehicle) {
        throw new Error(
          data.message || "Unable to load vehicle details."
        );
      }

      setVehicle(data.vehicle);
      setError("");
    } catch (loadError) {
      console.error(
        "Public vehicle details API error:",
        loadError
      );

      setVehicle(null);
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load vehicle details."
      );
    } finally {
      setLoading(false);
    }
  }, [vehicleId]);

  useEffect(() => {
    void Promise.resolve().then(loadVehicle);
  }, [loadVehicle]);

  const statusKey: VehicleStatus =
    vehicle && vehicle.status in statusStyles
      ? vehicle.status
      : "Available";

  return (
    <main className="public-detail-sans min-h-screen overflow-x-hidden bg-[#f7f7f8] pb-16 pt-24 text-[#17171a] sm:pt-28">
      <style>{marketFont}</style>

      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">

        {/* ========================================================== */}
        {/* BACK TO INVENTORY                                           */}
        {/* ========================================================== */}

        <div className="pt-2">
          <Link
            to="/vehicles"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#e4e4e7] bg-white px-4 text-sm font-semibold text-[#27282d] transition hover:border-[#d71920] hover:text-[#d71920] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d71920]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to inventory
          </Link>
        </div>

        {/* ========================================================== */}
        {/* LOADING                                                     */}
        {/* ========================================================== */}

        {loading ? (
          <div className="mt-5 grid grid-cols-1 gap-5 sm:mt-6 sm:gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div className="space-y-4">
              <div className="aspect-[4/3] animate-pulse rounded-2xl bg-[#ececef]" />

              <div className="flex gap-3">
                <div className="h-20 w-24 animate-pulse rounded-lg bg-[#ececef]" />
                <div className="h-20 w-24 animate-pulse rounded-lg bg-[#ececef]" />
              </div>

              <div className="h-6 w-40 animate-pulse rounded-lg bg-[#ececef]" />

              <div className="space-y-3">
                <div className="h-4 w-full animate-pulse rounded bg-[#ececef]" />
                <div className="h-4 w-5/6 animate-pulse rounded bg-[#ececef]" />
                <div className="h-4 w-4/6 animate-pulse rounded bg-[#ececef]" />
              </div>
            </div>

            <div className="h-[420px] animate-pulse rounded-2xl bg-[#ececef] lg:h-[620px]" />
          </div>
        ) : error || !vehicle ? (

          /* ======================================================== */
          /* ERROR                                                    */
          /* ======================================================== */

          <section
            className={`mx-auto mt-6 max-w-2xl overflow-hidden rounded-2xl border border-[#e7e7ea] bg-white text-center sm:mt-8 ${cardShadow}`}
          >
            <div className="h-[3px] bg-[#d71920]" aria-hidden="true" />

            <div className="px-5 py-12 sm:px-6 sm:py-14">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#d71920]/10 text-[#d71920]">
                <AlertCircle size={26} aria-hidden="true" />
              </span>

              <h1 className="public-detail-head mt-5 text-xl font-extrabold tracking-tight text-[#17171a] sm:text-2xl">
                Vehicle details unavailable
              </h1>

              <p className="mt-2 text-sm leading-6 text-[#62666f]">
                {error || "This vehicle may no longer be listed."}
              </p>

              <Link
                to="/vehicles"
                className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-xl bg-[#17171a] px-6 text-sm font-semibold text-white transition hover:bg-[#d71920] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d71920] focus-visible:ring-offset-2 sm:w-auto"
              >
                Browse vehicles
              </Link>
            </div>
          </section>

        ) : (

          /* ======================================================== */
          /* VEHICLE DETAILS                                          */
          /* On phones the price and specs come right after the photo, */
          /* then the overview; on desktop it is two columns.          */
          /* ======================================================== */

          <div className="mt-5 grid grid-cols-1 items-start gap-5 sm:mt-6 sm:gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-7">

            {/* ====================================================== */}
            {/* LEFT COLUMN                                             */}
            {/* ====================================================== */}

            <div className="contents lg:block lg:min-w-0">

              {/* ---------------- GALLERY ---------------- */}

              <div className="order-1 min-w-0 lg:order-none">
                <Gallery
                  key={vehicle._id}
                  title={vehicle.title}
                  images={vehicle.images ?? []}
                  status={vehicle.status}
                  statusKey={statusKey}
                  isBestSeller={Boolean(vehicle.isBestSeller)}
                  year={vehicle.year}
                />
              </div>

              {/* ---------------- OVERVIEW ---------------- */}

              {vehicle.description && (
                <section className="order-3 min-w-0 lg:order-none lg:mt-8">
                  <div className="mb-3 flex items-center gap-2.5">
                    <span className="h-[3px] w-6 shrink-0 rounded-full bg-[#d71920]" />

                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#d71920]">
                      Vehicle Overview
                    </span>
                  </div>

                  <h2 className="public-detail-head text-xl font-extrabold tracking-tight text-[#17171a] sm:text-2xl">
                    Overview
                  </h2>

                  <p className="mt-3 max-w-3xl whitespace-pre-line break-words text-sm leading-7 text-[#555962] sm:text-[15px]">
                    {vehicle.description}
                  </p>
                </section>
              )}

              {/* ---------------- TRUST STRIP ---------------- */}

              <div className="order-4 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:order-none lg:mt-8">
                <TrustItem
                  icon={ShieldCheck}
                  title="Verified Listing"
                  text="Vehicle details checked"
                />

                <TrustItem
                  icon={CheckCircle2}
                  title="Transparent Details"
                  text="Clear vehicle information"
                />

                <TrustItem
                  icon={Truck}
                  title="Ready to Discuss"
                  text="Connect with our team"
                />
              </div>
            </div>

            {/* ====================================================== */}
            {/* RIGHT COLUMN                                            */}
            {/* ====================================================== */}

            <section
              className={`order-2 min-w-0 overflow-hidden rounded-2xl border border-[#e7e7ea] bg-white p-5 sm:p-7 lg:sticky lg:top-28 lg:order-none ${cardShadow}`}
            >
              <div
                className="-mx-5 -mt-5 mb-5 h-[3px] bg-[#d71920] sm:-mx-7 sm:-mt-7"
                aria-hidden="true"
              />

              {/* Category + Best Seller */}

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#d71920]">
                  <span className="h-[3px] w-4 shrink-0 rounded-full bg-[#d71920]" />
                  {vehicle.brand}
                </p>

                <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6b6f78]">
                  <span className="text-[#c4c6cc]">•</span>
                  {getVehicleCategoryLabel(vehicle)}
                </p>

                {vehicle.isBestSeller && (
                  <span className="inline-flex items-center gap-2">
                    <span className="text-[#c4c6cc]">•</span>

                    <span className="rounded bg-[#d71920]/[0.07] px-2 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#b5141a]">
                      Best Seller
                    </span>
                  </span>
                )}
              </div>

              {/* Title */}

              <h1 className="public-detail-head mt-3 break-words text-[1.65rem] font-extrabold leading-[1.15] tracking-tight text-[#17171a] sm:text-[2.1rem]">
                {vehicle.title}
              </h1>

              <p className="mt-2 text-sm font-medium text-[#62666f] sm:text-base">
                {vehicle.brand}
                <span className="mx-1.5 text-[#d71920]">•</span>
                {vehicle.model}
              </p>

              {/* Location + Status */}

              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#62666f]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin
                    size={14}
                    className="text-[#d71920]"
                    aria-hidden="true"
                  />
                  {vehicle.location}
                </span>

                <span className="h-1 w-1 rounded-full bg-[#c4c6cc]" />

                <span
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-semibold ${statusStyles[statusKey]}`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${statusDots[statusKey]}`}
                  />

                  {vehicle.status}
                </span>
              </div>

              {/* ==================================================== */}
              {/* PRICE                                                 */}
              {/* ==================================================== */}

              <div className="mt-6 border-b border-[#ededf0] pb-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#80848d]">
                  Asking Price
                </p>

                <div className="mt-1.5 flex flex-wrap items-end gap-2">
                  <p className="public-detail-head text-[2rem] font-extrabold leading-none tracking-tight text-[#d71920] sm:text-[2.35rem]">
                    {formatPrice(vehicle.price)}
                  </p>

                  <span className="pb-0.5 text-xs font-medium text-[#6b6f78]">
                    on-road
                  </span>
                </div>

                <p className="mt-2.5 text-xs leading-5 text-[#6b6f78]">
                  Final price and transfer details can be discussed
                  with our team.
                </p>
              </div>

              {/* ==================================================== */}
              {/* SPECS                                                  */}
              {/* ==================================================== */}

              <div className="mt-5">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-sm font-bold text-[#17171a]">
                    Vehicle Details
                  </h2>

                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#80848d]">
                    Key Specs
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 min-[340px]:grid-cols-2 sm:gap-3">
                  <Detail
                    icon={CalendarDays}
                    label="Year"
                    value={String(vehicle.year)}
                  />

                  <Detail
                    icon={Gauge}
                    label="Kilometers"
                    value={`${vehicle.kilometers.toLocaleString(
                      "en-IN"
                    )} km`}
                  />

                  <Detail
                    icon={Fuel}
                    label="Fuel Type"
                    value={vehicle.fuelType}
                  />

                  <Detail
                    icon={Settings2}
                    label="Transmission"
                    value={vehicle.transmission}
                  />

                  <Detail
                    icon={MapPin}
                    label="Location"
                    value={vehicle.location}
                  />

                  <Detail
                    icon={CheckCircle2}
                    label="Availability"
                    value={vehicle.status}
                  />
                </div>
              </div>

              {/* ==================================================== */}
              {/* ABOUT                                                   */}
              {/* ==================================================== */}

              {vehicle.description && (
                <div className="mt-6 border-t border-[#ededf0] pt-5">
                  <h2 className="text-sm font-bold text-[#17171a]">
                    About this vehicle
                  </h2>

                  <p className="mt-2 line-clamp-4 whitespace-pre-line break-words text-sm leading-6 text-[#555962]">
                    {vehicle.description}
                  </p>
                </div>
              )}

              {/* ==================================================== */}
              {/* TRUST MESSAGE                                           */}
              {/* ==================================================== */}

              <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#e7e7ea] bg-[#f5f5f6] p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#d71920] ring-1 ring-[#e4e4e7]">
                  <ShieldCheck
                    size={18}
                    aria-hidden="true"
                  />
                </span>

                <p className="pt-0.5 text-xs leading-5 text-[#555962]">
                  Our team can help you with vehicle details,
                  pricing and the next steps for your purchase.
                </p>
              </div>

              {/* ==================================================== */}
              {/* EXISTING ACTION                                        */}
              {/* ==================================================== */}

              <Link
                to="/vehicles"
                className="mt-5 flex h-12 items-center justify-center rounded-xl bg-[#17171a] px-5 text-sm font-bold text-white transition hover:bg-[#d71920] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d71920] focus-visible:ring-offset-2"
              >
                Browse other vehicles
              </Link>
            </section>
          </div>
        )}
      </div>
    </main>
  );
};

/* ------------------------------------------------------------------ */
/* Gallery                                                            */
/* ------------------------------------------------------------------ */

interface GalleryProps {
  title: string;
  images: { url: string; publicId?: string }[];
  status: string;
  statusKey: VehicleStatus;
  isBestSeller?: boolean;
  year?: number;
}

const Gallery = ({
  title,
  images,
  status,
  statusKey,
  isBestSeller,
  year,
}: GalleryProps) => {
  const [active, setActive] = useState(0);

  const current = images[active]?.url;

  return (
    <section
      className={`overflow-hidden rounded-2xl border border-[#e7e7ea] bg-white ${cardShadow}`}
    >
      {/* ============================================================ */}
      {/* MAIN IMAGE                                                   */}
      {/* ============================================================ */}

      <div className="relative aspect-[4/3] overflow-hidden bg-[#f1f1f3] sm:aspect-[16/10] lg:aspect-[4/3]">
        {current ? (
          <img
            src={optimizeCloudinaryImageUrl(current, 1600)}
            alt={
              active === 0
                ? title
                : `${title} photo ${active + 1}`
            }
            width={1600}
            height={1200}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            onError={(event) => {
              if (!event.currentTarget.dataset.originalSource) {
                event.currentTarget.dataset.originalSource = "true";
                event.currentTarget.src = current;
              }
            }}
            className="h-full w-full object-contain transition-opacity duration-300"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[#9a9da5]">
            <Truck
              size={60}
              strokeWidth={1.3}
              aria-hidden="true"
            />
          </div>
        )}

        {/* Image Overlay */}

        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/30 via-black/10 to-transparent"
          aria-hidden="true"
        />

        {/* ========================================================== */}
        {/* TOP BADGES                                                 */}
        {/* ========================================================== */}

        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-2 sm:left-4 sm:top-4">
          {isBestSeller && (
            <span className="inline-flex items-center gap-1.5 rounded-md bg-white/95 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#b5141a] shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d71920]" aria-hidden="true" />
              Best Seller
            </span>
          )}

          {year && (
            <span className="rounded-md bg-[#17171a]/80 px-2.5 py-1.5 text-[10px] font-bold text-white backdrop-blur-sm">
              {year}
            </span>
          )}
        </div>

        {/* Status */}

        <span
          className={`absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[10px] font-semibold shadow-sm sm:right-4 sm:top-4 ${statusStyles[statusKey]}`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${statusDots[statusKey]}`}
          />

          {status}
        </span>

        {/* Image Counter */}

        {images.length > 1 && (
          <span className="absolute bottom-3 right-3 rounded-md bg-[#17171a]/80 px-2.5 py-1.5 text-[10px] font-semibold tabular-nums text-white backdrop-blur-sm sm:bottom-4 sm:right-4">
            {active + 1} / {images.length}
          </span>
        )}
      </div>

      {/* ============================================================ */}
      {/* THUMBNAILS                                                   */}
      {/* ============================================================ */}

      {images.length > 1 && (
        <div className="public-detail-noscroll flex snap-x gap-2.5 overflow-x-auto p-3 sm:gap-3 sm:p-4">
          {images.map((image, index) => (
            <button
              key={`${image.publicId ?? "image"}-${index}`}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show photo ${index + 1}`}
              aria-current={index === active}
              className={`relative aspect-[4/3] w-20 shrink-0 snap-start overflow-hidden rounded-lg bg-[#f1f1f3] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d71920] sm:w-24 ${
                index === active
                  ? "ring-2 ring-[#d71920] ring-offset-2"
                  : "opacity-70 ring-1 ring-[#e4e4e7] hover:opacity-100"
              }`}
            >
              <img
                src={optimizeCloudinaryImageUrl(image.url, 240)}
                alt=""
                width={240}
                height={180}
                loading="lazy"
                decoding="async"
                onError={(event) => {
                  if (!event.currentTarget.dataset.originalSource) {
                    event.currentTarget.dataset.originalSource = "true";
                    event.currentTarget.src = image.url;
                  }
                }}
                className="h-full w-full object-contain"
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Spec tile                                                          */
/* ------------------------------------------------------------------ */

interface DetailProps {
  icon: LucideIcon;
  label: string;
  value: string;
}

const Detail = ({
  icon: Icon,
  label,
  value,
}: DetailProps) => (
  <div className="flex min-w-0 items-center gap-2 rounded-xl border border-[#ededf0] bg-[#fafafa] p-2.5 sm:gap-2.5 sm:p-3">
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#d71920] ring-1 ring-[#e4e4e7] sm:h-10 sm:w-10">
      <Icon
        size={17}
        strokeWidth={1.8}
        aria-hidden="true"
      />
    </span>

    <span className="min-w-0">
      <span className="block text-[10px] font-medium text-[#80848d] sm:text-[11px]">
        {label}
      </span>

      <span className="block break-words text-xs font-bold leading-snug text-[#17171a] sm:text-sm">
        {value}
      </span>
    </span>
  </div>
);

/* ------------------------------------------------------------------ */
/* Trust item                                                         */
/* ------------------------------------------------------------------ */

interface TrustItemProps {
  icon: LucideIcon;
  title: string;
  text: string;
}

const TrustItem = ({
  icon: Icon,
  title,
  text,
}: TrustItemProps) => (
  <div className="flex items-center gap-3 rounded-xl border border-[#e7e7ea] bg-white px-4 py-3.5">
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#d71920] text-white">
      <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
    </span>

    <span className="min-w-0">
      <span className="block text-xs font-bold text-[#17171a]">
        {title}
      </span>

      <span className="mt-0.5 block text-[10px] leading-4 text-[#6b6f78]">
        {text}
      </span>
    </span>
  </div>
);

export default PublicVehicleDetails;