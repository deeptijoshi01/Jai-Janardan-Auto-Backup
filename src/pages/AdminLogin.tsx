import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Truck,
  BadgeCheck,
  BarChart3,
  Loader2,
  AlertCircle,
  Check,
} from "lucide-react";

import logo from "../assets/logo.webp";
import { loginAdmin } from "../services/adminAuth";

const heroBg = "/images/hero-desktop-1a43e2d810.webp";

/* Palette (from logo): red #d71920 · red dark #b01017 · black #15171c · white · grey #f4f5f7 */

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap');

.jj-sans { font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; }
.jj-head { font-family: 'Archivo', 'Inter', ui-sans-serif, system-ui, sans-serif; }

@keyframes jj-rise  { from { opacity:0; transform:translateY(18px) } to { opacity:1; transform:none } }
@keyframes jj-kb    { 0% { transform:scale(1.04) } 50% { transform:scale(1.12) translate(-1%,-1%) } 100% { transform:scale(1.04) } }
@keyframes jj-sheen { from { transform:translateX(-120%) skewX(-20deg) } to { transform:translateX(450%) skewX(-20deg) } }
@keyframes jj-shake { 0%,100% { transform:translateX(0) } 25% { transform:translateX(-7px) } 50% { transform:translateX(6px) } 75% { transform:translateX(-3px) } }
@keyframes jj-pop   { 0% { transform:scale(.4); opacity:0 } 70% { transform:scale(1.2) } 100% { transform:scale(1); opacity:1 } }
@keyframes jj-draw  { from { width:0 } to { width:3rem } }

.jj-rise  { animation: jj-rise .9s cubic-bezier(.2,.7,.2,1) both }
.jj-kb    { animation: jj-kb 30s ease-in-out infinite }
.jj-shake { animation: jj-shake .45s ease }
.jj-pop   { animation: jj-pop .5s cubic-bezier(.2,.9,.3,1.3) both }
.jj-line  { animation: jj-draw 1.1s .5s cubic-bezier(.2,.7,.2,1) both }
.jj-btn:hover .jj-sheen { animation: jj-sheen .9s ease }

/* keep browser autofill from painting its own colour inside the inputs */
.jj-input:-webkit-autofill {
  -webkit-text-fill-color: #15171c;
  caret-color: #15171c;
  box-shadow: 0 0 0 1000px #f4f5f7 inset;
  transition: background-color 99999s ease-in-out 0s;
}

@media (prefers-reduced-motion: reduce) {
  .jj-rise,.jj-kb,.jj-shake,.jj-pop,.jj-line,.jj-btn:hover .jj-sheen { animation:none !important }
}
`;

const features = [
  { icon: BadgeCheck, title: "Verified", sub: "Vehicles" },
  { icon: Truck, title: "Wide", sub: "Inventory" },
  { icon: BarChart3, title: "Smart", sub: "Management" },
];

const labelCls =
  "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[15px] text-[#15171c]/50 transition-all duration-200 peer-focus:top-3.5 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-[#d71920] peer-[:not(:placeholder-shown)]:top-3.5 peer-[:not(:placeholder-shown)]:text-xs";

const inputCls =
  "jj-input peer h-14 w-full rounded-xl border border-black/15 bg-[#f4f5f7] px-4 pt-5 text-base text-[#15171c] outline-none transition placeholder-transparent focus:border-[#d71920] focus:bg-white focus:ring-4 focus:ring-[#d71920]/10";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const AdminLogin = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const passwordChanged =
    (location.state as { passwordChanged?: boolean } | null)?.passwordChanged === true;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [errorKey, setErrorKey] = useState(0);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const fail = (msg: string) => {
    setError(msg);
    setErrorKey((k) => k + 1);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading || success) return;
    setError("");

    if (
      !EMAIL_PATTERN.test(email.trim()) ||
      email.trim().length > 254 ||
      !password.trim()
    ) {
      fail("Enter your email and password to continue.");
      return;
    }

    setLoading(true);
    try {
      await loginAdmin(email.trim(), password, rememberMe);
      setSuccess(true);
      setTimeout(() => navigate("/admin"), 500);
    } catch (loginError) {
      fail(loginError instanceof Error ? loginError.message : "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="jj-sans relative min-h-[100dvh] overflow-hidden bg-[#15171c] text-white">
      <style>{styles}</style>

      {/* ============ FULL-SCREEN BACKGROUND ============ */}
      <div className="fixed inset-0">
        <img
          src={heroBg}
          alt=""
          aria-hidden
          className="h-full w-full object-cover object-[62%_center]"
        />
        {/* dark shade: strong on phones so text and card stay readable, lighter on desktop */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#15171c]/90 via-[#15171c]/70 to-[#15171c]/95" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-[#15171c]/90 via-[#15171c]/35 to-[#15171c]/80 lg:block" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_100%,rgba(215,25,32,0.28),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_100%_0%,rgba(215,25,32,0.20),transparent_50%)]" />
      </div>

      {/* ============ CONTENT ============ */}
      <div className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-[1400px] flex-col px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-12 lg:py-10">
        {/* Brand + message */}
        <div className="flex flex-col lg:min-h-[calc(100dvh-5rem)] lg:flex-1 lg:justify-between">
          <div className="jj-rise flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-white p-1 shadow-lg ring-2 ring-[#d71920] sm:h-14 sm:w-14">
              <img src={logo} alt="Jai Janardan Auto logo" className="h-full w-full object-contain" />
            </div>
            <div className="leading-tight">
              <p className="jj-head text-lg font-extrabold tracking-tight sm:text-2xl">
                Jai Janardan <span className="text-[#ff3d46]">Auto</span>
              </p>
              <p className="text-[11px] text-white/65 sm:text-xs">Commercial vehicle dealership</p>
            </div>
          </div>

          <div className="mt-6 max-w-xl lg:mt-0">
            <h1
              className="jj-head jj-rise text-[1.75rem] font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.6rem]"
              style={{ animationDelay: ".2s" }}
            >
              Vehicles that
              <br />
              <span className="text-[#ff3d46]">move business forward.</span>
            </h1>
            <div className="jj-line mt-4 h-1 w-12 -skew-x-[28deg] rounded bg-[#d71920] lg:mt-5" />
            <p
              className="jj-rise mt-5 hidden max-w-md text-base leading-7 text-white/75 lg:block"
              style={{ animationDelay: ".45s" }}
            >
              Reliable commercial vehicles, trusted service and a smarter way to manage your inventory.
            </p>

            <div className="mt-9 hidden max-w-lg grid-cols-3 gap-3 lg:grid">
              {features.map(({ icon: Icon, title, sub }, i) => (
                <div
                  key={title}
                  className="jj-rise rounded-2xl border border-white/15 bg-white/[0.08] p-4 backdrop-blur-md"
                  style={{ animationDelay: `${0.6 + i * 0.1}s` }}
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d71920] shadow-md shadow-[#d71920]/30">
                    <Icon size={18} className="text-white" />
                  </span>
                  <p className="mt-3 text-sm font-semibold">{title}</p>
                  <p className="text-xs text-white/60">{sub}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="hidden text-xs text-white/45 lg:block">Vehicles · People · Progress</p>
        </div>

        {/* ============ LOGIN CARD ============ */}
        <div
          className="jj-rise mt-6 w-full max-w-[440px] self-center lg:mt-0 lg:mr-6 lg:shrink-0"
          style={{ animationDelay: ".3s" }}
        >
          <div className="rounded-3xl bg-white p-5 text-[#15171c] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.7)] sm:p-8">
            <div className="flex items-center gap-2.5">
              <span className="h-1 w-6 -skew-x-[28deg] bg-[#d71920]" />
              <p className="text-sm font-semibold text-[#d71920]">Admin portal</p>
            </div>
            <h2 className="jj-head mt-2 text-[1.6rem] font-extrabold leading-tight tracking-tight sm:text-3xl">
              Sign in to your account
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#15171c]/60">
              Manage vehicles, enquiries and day-to-day business from one place.
            </p>

            {passwordChanged && (
              <p
                role="status"
                className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
              >
                Password changed successfully. Sign in with your new password.
              </p>
            )}

            {error && (
              <div
                key={errorKey}
                role="alert"
                className="jj-shake mt-5 flex items-start gap-2.5 rounded-xl border border-[#d71920]/25 bg-[#d71920]/[0.07] px-4 py-3 text-sm text-[#a30f16]"
              >
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  inputMode="email"
                  autoCapitalize="none"
                  autoCorrect="off"
                  autoComplete="email"
                  enterKeyHint="next"
                  spellCheck={false}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder=" "
                  className={inputCls}
                />
                <label htmlFor="email" className={labelCls}>Email address</label>
              </div>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  enterKeyHint="go"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder=" "
                  className={`${inputCls} pr-14`}
                />
                <label htmlFor="password" className={labelCls}>Password</label>
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-1.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg text-[#15171c]/50 transition hover:text-[#d71920] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d71920]"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3">
                <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-[18px] w-[18px] rounded accent-[#d71920]"
                  />
                  <span className="text-sm text-[#15171c]/75">Remember me</span>
                </label>
                <Link
                  to="/admin/forgot-password"
                  className="flex min-h-[44px] items-center text-sm font-semibold text-[#d71920] transition hover:text-[#b01017]"
                >
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={loading || success}
                className={`jj-btn group relative flex h-14 w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl text-[15px] font-semibold text-white shadow-[0_14px_30px_-12px_rgba(215,25,32,0.65)] transition active:scale-[0.99] disabled:cursor-default ${
                  success ? "bg-[#2f7a46]" : "bg-[#d71920] hover:bg-[#b01017]"
                }`}
              >
                <span className="jj-sheen pointer-events-none absolute inset-y-0 left-0 w-1/4 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                {success ? (
                  <>
                    <Check size={20} className="jj-pop" />
                    <span>Welcome back</span>
                  </>
                ) : loading ? (
                  <>
                    <Loader2 size={19} className="animate-spin" />
                    <span>Signing in…</span>
                  </>
                ) : (
                  <>
                    <span>Sign in</span>
                    <ArrowRight size={19} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 flex items-center gap-3 rounded-xl bg-[#f4f5f7] p-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#d71920] text-white">
                <ShieldCheck size={20} />
              </div>
              <p className="text-xs leading-5 text-[#15171c]/60">
                <span className="block text-sm font-semibold text-[#15171c]">Authorised staff only</span>
                Your business data stays protected.
              </p>
            </div>
          </div>

          <div className="mt-4 text-center">
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-white/80 transition hover:text-white"
            >
              ← Back to website
            </Link>
            <p className="text-xs text-white/45">© {new Date().getFullYear()} Jai Janardan Auto</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;