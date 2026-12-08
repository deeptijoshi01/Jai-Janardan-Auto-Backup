import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { createPortal } from "react-dom";
import logo from "../../assets/logo.webp";

/* Palette (from logo): red #d71920, red dark #b01017, black #15171c, white #ffffff, grey #f4f5f7 */

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Buy Vehicles", path: "/vehicles" },
  { name: "Sell Your Vehicle", path: "/sell-your-vehicle" },
  { name: "Finance", path: "/finance" },
  { name: "About Us", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const assurances = ["Verified Documents", "Finance Support", "Expert Guidance"];

const fontCss = `
.nav-sans{font-family:'Inter',system-ui,sans-serif}
.nav-head{font-family:'Archivo','Inter',system-ui,sans-serif}
@keyframes nav-menu-enter{from{opacity:0}to{opacity:1}}
@keyframes nav-menu-item-enter{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
@keyframes nav-indicator-enter{from{opacity:.5;transform:scaleX(.7)}to{opacity:1;transform:scaleX(1)}}
.nav-menu-enter{animation:nav-menu-enter .2s ease-out both}
.nav-menu-item{animation:nav-menu-item-enter .28s ease-out both}
.nav-indicator{animation:nav-indicator-enter .18s ease-out both}
@media(prefers-reduced-motion:reduce){.nav-menu-enter,.nav-menu-item,.nav-indicator{animation:none}}
`;

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d71920]";

const isActivePath = (path: string, pathname: string) =>
  path === "/" ? pathname === "/" : pathname.startsWith(path);

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const scrollProgressRef = useRef<HTMLDivElement>(null);
  const wasMenuOpen = useRef(false);
  const { pathname } = useLocation();

  // Header compacts slightly once the page scrolls
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        frame = 0;
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress =
          scrollableHeight > 0
            ? Math.min(Math.max(window.scrollY / scrollableHeight, 0), 1)
            : 0;
        if (scrollProgressRef.current) {
          scrollProgressRef.current.style.transform = `scaleX(${progress})`;
        }
        setScrolled(window.scrollY > 16);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Lock page scroll, close on Escape, close when resized to desktop
  useEffect(() => {
    if (!menuOpen) {
      if (wasMenuOpen.current) menuButtonRef.current?.focus();
      wasMenuOpen.current = false;
      return;
    }

    wasMenuOpen.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document
      .querySelector<HTMLElement>("#mobile-menu a[href]")
      ?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        return;
      }

      if (e.key !== "Tab") return;

      const menuLinks = Array.from(
        document.querySelectorAll<HTMLElement>("#mobile-menu a[href]")
      );
      const focusable = [...menuLinks, menuButtonRef.current].filter(
        (element): element is HTMLElement => element !== null
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeElement = document.activeElement;
      const activeIndex =
        activeElement instanceof HTMLElement
          ? focusable.indexOf(activeElement)
          : -1;

      if (e.shiftKey && activeIndex <= 0) {
        e.preventDefault();
        last?.focus();
      } else if (
        !e.shiftKey &&
        (activeIndex === focusable.length - 1 || activeIndex < 0)
      ) {
        e.preventDefault();
        first?.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const activeLink = navLinks.find((l) => isActivePath(l.path, pathname))?.path;
  const indicator = hovered ?? activeLink ?? null;

  return (
    <header
      className={`nav-sans fixed inset-x-0 top-0 z-50 w-full border-b border-black/10 bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
        scrolled || menuOpen
          ? "shadow-[0_10px_30px_-16px_rgba(0,0,0,0.35)]"
          : "shadow-none"
      }`}
    >
      <style>{fontCss}</style>

      {/* Red accent rule along the very top edge */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#b01017] via-[#d71920] to-[#b01017]"
      />

      <nav
        className={`mx-auto flex max-w-[1320px] items-center justify-between px-5 transition-[height] duration-300 sm:px-8 lg:px-10 ${
          scrolled ? "h-14 lg:h-[68px]" : "h-16 lg:h-[78px]"
        }`}
        aria-label="Main"
      >
        {/* Logo (logo background is white, so it sits flush on the white bar) */}
        <Link
          to="/"
          className={`flex shrink-0 items-center rounded-md ${focusRing}`}
          aria-label="Jai Janardan Auto home"
        >
          <img
            src={logo}
            alt="Jai Janardan Auto"
              width={384}
              height={256}
            className={`object-contain transition-[height,width] duration-300 ${
              scrolled
                ? "h-9 w-[54px] sm:h-10 sm:w-[60px] lg:h-12 lg:w-[72px]"
                : "h-10 w-[60px] sm:h-11 sm:w-[66px] lg:h-14 lg:w-[84px]"
            }`}
          />
        </Link>

        {/* Desktop navigation with a sliding red indicator */}
        <ul
          className="hidden flex-1 items-center justify-center lg:flex"
          onMouseLeave={() => setHovered(null)}
        >
          {navLinks.map((link) => {
            const active = isActivePath(link.path, pathname);
            return (
              <li key={link.path} className="relative">
                <NavLink
                  to={link.path}
                  end={link.path === "/"}
                  onMouseEnter={() => setHovered(link.path)}
                  onFocus={() => setHovered(link.path)}
                  onBlur={() => setHovered(null)}
                  className={`relative block whitespace-nowrap px-3 py-3 text-[13.5px] font-semibold transition-colors duration-200 xl:px-4 xl:text-[15px] ${focusRing} ${
                    active || hovered === link.path
                      ? "text-[#d71920]"
                      : "text-[#15171c]/80"
                  }`}
                >
                  {link.name}
                </NavLink>
                {indicator === link.path && (
                  <span
                    aria-hidden="true"
                    className="nav-indicator pointer-events-none absolute inset-x-3 -bottom-px h-[3px] rounded-full bg-[#d71920] xl:inset-x-4"
                  />
                )}
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA */}
        <Link
          to="/sell-your-vehicle"
          className={`group hidden h-11 shrink-0 items-center gap-2 rounded-lg bg-[#d71920] px-5 text-sm font-semibold text-white shadow-md shadow-[#d71920]/25 transition-colors hover:bg-[#b01017] lg:inline-flex ${focusRing}`}
        >
          List your vehicle
          <ArrowUpRight
            size={16}
            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>

        {/* Mobile menu button */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className={`flex h-11 w-11 items-center justify-center rounded-lg border border-[#15171c]/15 text-[#15171c] transition-colors hover:border-[#d71920] hover:text-[#d71920] lg:hidden ${focusRing}`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Scroll progress */}
      <div
        ref={scrollProgressRef}
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[#d71920]"
        style={{ transform: "scaleX(0)" }}
      />

      {/* Mobile menu: full-height panel under the bar */}
      {createPortal(
        menuOpen && (
            <div
              id="mobile-menu"
              role="region"
              aria-label="Mobile navigation"
              className={`nav-menu-enter nav-sans fixed inset-x-0 bottom-0 z-[70] overflow-y-auto overscroll-contain bg-white lg:hidden ${
                scrolled ? "top-[60px]" : "top-[68px]"
              }`}
            >
              <div className="mx-auto flex min-h-full max-w-[1320px] flex-col px-5 pb-8 pt-2 sm:px-8">
                <ul className="border-t border-black/10">
                  {navLinks.map((link, i) => {
                    const active = isActivePath(link.path, pathname);
                    return (
                      <li
                        key={link.path}
                        style={{ animationDelay: `${0.04 + i * 0.045}s` }}
                        className="nav-menu-item border-b border-black/10"
                      >
                        <NavLink
                          to={link.path}
                          end={link.path === "/"}
                          onClick={() => setMenuOpen(false)}
                          className={`group flex min-h-[58px] items-center gap-3 py-3 ${focusRing} ${
                            active ? "text-[#d71920]" : "text-[#15171c]"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`h-6 w-1 rounded-full transition-all duration-200 ${
                              active ? "bg-[#d71920]" : "bg-transparent"
                            }`}
                          />
                          <span className="nav-head flex-1 text-[1.1rem] font-semibold leading-tight">
                            {link.name}
                          </span>
                          <ArrowRight
                            size={18}
                            className={`transition-all duration-200 ${
                              active
                                ? "translate-x-0 text-[#d71920] opacity-100"
                                : "-translate-x-1 text-[#d71920] opacity-40 group-hover:translate-x-0 group-hover:opacity-100"
                            }`}
                          />
                        </NavLink>
                      </li>
                    );
                  })}
                </ul>

                {/* Bottom block: CTA + assurances */}
                <div className="mt-auto pt-8">
                  <div className="rounded-xl border border-black/10 bg-[#f4f5f7] p-5">
                    <p className="nav-head text-lg font-bold text-[#15171c]">
                      Have a vehicle to sell?
                    </p>
                    <p className="mt-1 text-sm text-[#15171c]/65">
                      List it with Jai Janardan Auto.
                    </p>
                    <Link
                      to="/sell-your-vehicle"
                      onClick={() => setMenuOpen(false)}
                      className={`mt-4 flex h-12 items-center justify-center gap-2 rounded-lg bg-[#d71920] text-sm font-semibold text-white transition-colors hover:bg-[#b01017] ${focusRing}`}
                    >
                      List your vehicle
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>

                  <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                    {assurances.map((a) => (
                      <li
                        key={a}
                        className="flex items-center gap-2 text-xs font-medium text-[#15171c]/65"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#d71920]"
                        />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
        ),
        document.body
      )}
    </header>
  );
}