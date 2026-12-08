import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import {
  ArrowUp,
  ChevronRight,
  Compass,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.jpeg";

/* -------------------------------------------------------------------------- */
/*  DATA                                                                      */
/* -------------------------------------------------------------------------- */

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Buy Vehicles", to: "/vehicles" },
  { label: "Sell Your Vehicle", to: "/sell-your-vehicle" },
];

const vehicleCategories = [
  { label: "Commercial Vehicles", category: "commercial" },
  { label: "Cars", category: "cars" },
  { label: "Tippers", category: "commercial" },
  { label: "Trailers", category: "commercial" },
  { label: "LCV / HCV", category: "commercial" },
];

// Signboard varun ghetlele contact details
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

const PRIMARY_PHONE = "9881880312"; // Santosh Deshmukh
const WHATSAPP_PHONE = "8378913269"; // Roshan Deshmukh
const WHATSAPP_TEXT = encodeURIComponent(
  "Namaste, mala Jai Janardan Auto kadun vehicle baddal mahiti pahije."
);
// Exact location milale ki ha link Google Maps share link ne replace kara.
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Jai+Janardan+Auto";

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

/* -------------------------------------------------------------------------- */
/*  STYLES  (logo theme: red #d71920, black #111113, white)                   */
/* -------------------------------------------------------------------------- */

const focusRing =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4d57]";

const linkClass = `inline-flex min-h-11 items-center rounded-sm text-sm text-white/65 decoration-[#d71920] decoration-2 underline-offset-[6px] transition-colors hover:text-white hover:underline lg:min-h-9 ${focusRing}`;

const actionBase = `inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg px-2 text-[13px] font-semibold transition-colors ${focusRing}`;

const actionPrimary = `${actionBase} bg-[#d71920] text-white hover:bg-[#b5141a] min-[360px]:col-span-2 sm:col-span-1`;

const actionSecondary = `${actionBase} border border-white/15 text-white hover:border-white/35 hover:bg-white/[0.05]`;

const contactRow = `group flex min-h-11 items-center justify-between gap-2 rounded-sm text-sm font-medium text-white/80 transition-colors hover:text-white ${focusRing}`;

const rowArrow =
  "shrink-0 text-white/30 transition-colors group-hover:text-[#ff4d57]";

/* -------------------------------------------------------------------------- */
/*  SMALL HELPERS                                                             */
/* -------------------------------------------------------------------------- */

/** Gently fades content in when it scrolls into view. */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-500 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function FooterLinkColumn({
  title,
  children,
  listClassName = "flex flex-col items-start",
}: {
  title: string;
  children: ReactNode;
  listClassName?: string;
}) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
        {title}
      </h3>
      <div className={`mt-3 ${listClassName}`}>{children}</div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  FOOTER                                                                    */
/* -------------------------------------------------------------------------- */

export default function Footer() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  // Normal page link: same page var click kela tar smooth top, navhin page var instant top.
  const handleRouteClick = (to: string) => () => {
    const samePage = pathname === to.split("?")[0].split("#")[0];
    window.scrollTo({ top: 0, behavior: samePage ? "smooth" : "auto" });
  };

  // "/#how-it-works" sarkhe hash links: kontyahi page varun kaam karnar.
  const goToSection = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    const scrollNow = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return true;
      }
      return false;
    };

    if (pathname === "/") {
      if (!scrollNow()) window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", `/#${id}`);
      return;
    }

    navigate({ pathname: "/", hash: `#${id}` });
    let tries = 0;
    const timer = window.setInterval(() => {
      tries += 1;
      if (scrollNow() || tries > 15) window.clearInterval(timer);
    }, 120);
  };

  return (
    <footer className="border-t-[3px] border-[#d71920] bg-[#111113] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* ============ CTA PANEL ============ */}
        <Reveal className="pt-8 sm:pt-12">
          <div className="rounded-2xl border border-white/10 bg-[#19191d] p-5 sm:p-8">
            <div className="flex flex-col gap-7 xl:flex-row xl:items-center xl:justify-between xl:gap-10">
              {/* headline */}
              <div className="xl:max-w-md xl:flex-1">
                <span
                  className="mb-3 block h-[3px] w-8 rounded-full bg-[#d71920]"
                  aria-hidden="true"
                />
                <p className="text-[1.4rem] font-bold leading-snug tracking-tight sm:text-2xl">
                  Looking for the Right Vehicle?
                </p>
                <p className="mt-2 text-sm leading-6 text-white/60">
                  Talk to the Jai Janardan Auto team today.
                </p>

                {/* main actions */}
                <div className="mt-5 grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 sm:max-w-md sm:grid-cols-3">
                  <a href={telHref(PRIMARY_PHONE)} className={actionPrimary}>
                    <Phone size={16} aria-hidden="true" />
                    Contact Us
                  </a>
                  <a
                    href={waHref(WHATSAPP_PHONE, WHATSAPP_TEXT)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={actionSecondary}
                  >
                    <MessageCircle
                      size={16}
                      className="text-emerald-400"
                      aria-hidden="true"
                    />
                    WhatsApp Us
                  </a>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={actionSecondary}
                  >
                    <Compass
                      size={16}
                      className="text-white/60"
                      aria-hidden="true"
                    />
                    Get Directions
                  </a>
                </div>
              </div>

              {/* team cards */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:max-w-xl xl:flex-1">
                {team.map((person, i) => (
                  <Reveal key={person.name} delay={100 + i * 80}>
                    <div className="h-full rounded-xl border border-white/10 bg-white/[0.02] px-4 pb-1 pt-4">
                      <div className="flex items-center gap-3 pb-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-[13px] font-semibold">
                          {initials(person.name)}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[15px] font-semibold leading-snug">
                            {person.name}
                          </p>
                          <p className="text-xs leading-5 text-white/50">
                            {person.marathi}
                          </p>
                        </div>
                      </div>

                      <div className="divide-y divide-white/10 border-t border-white/10">
                        {person.phones.map((num) => (
                          <a key={num} href={telHref(num)} className={contactRow}>
                            <span className="flex items-center gap-2.5 whitespace-nowrap tabular-nums">
                              <Phone
                                size={14}
                                className="text-white/45"
                                aria-hidden="true"
                              />
                              +91 {prettyPhone(num)}
                            </span>
                            <ChevronRight
                              size={15}
                              className={rowArrow}
                              aria-hidden="true"
                            />
                          </a>
                        ))}

                        {person.whatsapp && (
                          <a
                            href={waHref(person.whatsapp, WHATSAPP_TEXT)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={contactRow}
                          >
                            <span className="flex items-center gap-2.5">
                              <MessageCircle
                                size={14}
                                className="text-emerald-400"
                                aria-hidden="true"
                              />
                              Chat on WhatsApp
                            </span>
                            <ChevronRight
                              size={15}
                              className={rowArrow}
                              aria-hidden="true"
                            />
                          </a>
                        )}
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* ============ MAIN GRID ============ */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 py-10 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-x-12 lg:py-14">
          {/* Brand */}
          <Reveal className="col-span-2 lg:col-span-1">
            <Link
              to="/"
              onClick={handleRouteClick("/")}
              aria-label="Jai Janardan Auto home"
              className={`inline-flex rounded-lg bg-white p-2 ${focusRing}`}
            >
              <img
                src={logo}
                alt="Jai Janardan Auto"
                className="h-14 w-auto max-w-[156px] object-contain"
              />
            </Link>

            <h2 className="mt-4 text-lg font-bold tracking-tight">
              Jai Janardan Auto
            </h2>
            <p className="mt-2 max-w-xs text-sm leading-6 text-white/60">
              Your trusted partner for commercial vehicles. Buy, Sell and
              Finance with confidence.
            </p>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-2 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm text-white/65 transition-colors hover:text-white ${focusRing}`}
            >
              <MapPin
                size={15}
                className="text-[#ff4d57]"
                aria-hidden="true"
              />
              View on Google Maps
            </a>
          </Reveal>

          <Reveal delay={80}>
            <FooterLinkColumn title="Quick Links">
              {quickLinks.map(({ label, to }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={handleRouteClick(to)}
                  className={linkClass}
                >
                  {label}
                </Link>
              ))}
            </FooterLinkColumn>
          </Reveal>

          <Reveal delay={160}>
            <FooterLinkColumn title="Support">
              <a
                href="/#how-it-works"
                onClick={goToSection("how-it-works")}
                className={linkClass}
              >
                How It Works
              </a>
              <a href={telHref(PRIMARY_PHONE)} className={linkClass}>
                Call Us
              </a>
              <a
                href={waHref(WHATSAPP_PHONE, WHATSAPP_TEXT)}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                WhatsApp
              </a>
            </FooterLinkColumn>
          </Reveal>

          <Reveal delay={240} className="col-span-2 lg:col-span-1">
            <FooterLinkColumn
              title="Vehicle Categories"
              listClassName="grid grid-cols-2 justify-items-start gap-x-6 lg:flex lg:flex-col lg:items-start"
            >
              {vehicleCategories.map(({ label, category }) => (
                <Link
                  key={label}
                  to={`/vehicles?category=${category}`}
                  onClick={handleRouteClick("/vehicles")}
                  className={linkClass}
                >
                  {label}
                </Link>
              ))}
            </FooterLinkColumn>
          </Reveal>
        </div>

        {/* ============ BOTTOM BAR ============ */}
        {/* extra space so a floating WhatsApp button does not cover this row */}
        <div className="flex flex-col gap-3 border-t border-white/10 pb-24 pt-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:pb-5 sm:pr-20 2xl:pr-0">
          <p>© 2026 Jai Janardan Auto. All rights reserved.</p>

          <div className="flex items-center justify-between gap-4 sm:justify-end sm:gap-6">
            <p className="flex items-center gap-2 tracking-wide">
              Vehicles <span className="text-[#ff4d57]">•</span> People
              <span className="text-[#ff4d57]">•</span> Progress
            </p>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#d71920] hover:bg-[#d71920] ${focusRing}`}
            >
              <ArrowUp size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}