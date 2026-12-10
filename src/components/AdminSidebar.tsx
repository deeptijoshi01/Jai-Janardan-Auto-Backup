import { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Truck,
  PlusCircle,
  Tags,
  MessageSquare,
  Settings,
  LogOut,
  X,
  ClipboardList,
} from "lucide-react";

// Adjust these two paths if this file lives in a different folder.
import logo from "../assets/logo.webp";
import bg2 from "../assets/admindashboard/bg2.webp";
import { logoutAdmin } from "../services/adminAuth";

/* Palette (from logo): red #d71920 · red dark #b01017 · black #15171c · white · grey #f4f5f7 */

interface AdminSidebarProps {
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

const menuItems = [
  { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { name: "All Vehicles", path: "/admin/vehicles", icon: Truck },
  { name: "Add Vehicle", path: "/admin/vehicles/add", icon: PlusCircle },
  { name: "Sell Requests", path: "/admin/sell-requests", icon: ClipboardList },
  { name: "Categories", path: "/admin/categories", icon: Tags },
  { name: "Enquiries", path: "/admin/enquiries", icon: MessageSquare },
  { name: "Settings", path: "/admin/settings", icon: Settings },
];

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=Inter:wght@400;500;600&display=swap');
.jj-head { font-family: 'Archivo', 'Inter', system-ui, sans-serif; }
.jj-sidebar { font-family: 'Inter', system-ui, sans-serif; }
`;

const AdminSidebar = ({ mobileOpen, setMobileOpen }: AdminSidebarProps) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [logoutError, setLogoutError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLogoutError("");
    setLoggingOut(true);
    try {
      await logoutAdmin();
      setMobileOpen(false);
      navigate("/admin/login", { replace: true });
    } catch (error) {
      setLogoutError(
        error instanceof Error ? error.message : "Unable to sign out."
      );
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <>
      <style>{styles}</style>

      {/* Mobile overlay */}
      <div
        onClick={() => setMobileOpen(false)}
        aria-hidden
        className={`fixed inset-0 z-40 bg-[#15171c]/60 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Sidebar */}
      <aside
        className={`jj-sidebar fixed left-0 top-0 z-50 flex h-[100dvh] w-72 max-w-[85vw] flex-col overflow-hidden border-r border-black/10 bg-white shadow-2xl transition-transform duration-300 ease-out lg:translate-x-0 lg:shadow-none ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Red accent rule along the top edge */}
        <div
          aria-hidden="true"
          className="h-[3px] w-full shrink-0 bg-gradient-to-r from-[#b01017] via-[#d71920] to-[#b01017]"
        />

        {/* Brand */}
        <div className="flex items-center justify-between border-b border-black/10 px-5 pb-4 pt-4">
          <Link
            to="/admin"
            onClick={() => setMobileOpen(false)}
            className="flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d71920]"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1 shadow-sm ring-1 ring-black/10">
              <img
                src={logo}
                alt="Jai Janardan Auto"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <h1 className="jj-head text-[1.15rem] font-extrabold tracking-tight text-[#15171c]">
                Jai <span className="text-[#d71920]">Janardan</span>
              </h1>
              <p className="mt-0.5 text-[10px] font-semibold tracking-[0.18em] text-[#15171c]/50">
                AUTO • ADMIN
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-[#15171c]/60 transition hover:bg-[#f4f5f7] hover:text-[#d71920] lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/admin" || item.path === "/admin/vehicles/add"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) => {
                  const active =
                    isActive &&
                    !(
                      item.path === "/admin/vehicles" &&
                      pathname.startsWith("/admin/vehicles/add")
                    );
                  return `group relative flex min-h-[46px] items-center gap-3 rounded-xl px-4 text-sm font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d71920] ${
                    active
                      ? "bg-[#d71920] text-white shadow-[0_10px_24px_-12px_rgba(215,25,32,0.8)]"
                      : "text-[#15171c]/75 hover:bg-[#f4f5f7] hover:text-[#15171c]"
                  }`;
                }}
              >
                {({ isActive }) => {
                  const active =
                    isActive &&
                    !(
                      item.path === "/admin/vehicles" &&
                      pathname.startsWith("/admin/vehicles/add")
                    );
                  return (
                    <>
                      <Icon
                        size={19}
                        strokeWidth={1.9}
                        className={
                          active
                            ? "text-white"
                            : "text-[#15171c]/45 transition-colors group-hover:text-[#d71920]"
                        }
                      />
                      <span>{item.name}</span>
                    </>
                  );
                }}
              </NavLink>
            );
          })}
        </nav>

        {/* Brand image (only on taller screens) */}
        <div className="relative hidden h-52 shrink-0 [@media(min-height:800px)]:block">
          <img
            src={bg2}
            alt=""
            aria-hidden
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white via-white/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#15171c]/85 via-[#15171c]/15 to-transparent" />
          <span
            aria-hidden="true"
            className="absolute bottom-[4.25rem] left-5 h-1 w-8 -skew-x-[28deg] bg-[#d71920]"
          />
          <p className="jj-head absolute bottom-4 left-5 text-lg font-extrabold leading-[1.15] text-white">
            Driving
            <br />
            Businesses
            <br />
            Forward
          </p>
        </div>

        {/* Logout */}
        <div className="shrink-0 border-t border-black/10 bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          {logoutError && (
            <p role="alert" className="mb-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-800">
              {logoutError}
            </p>
          )}
          <button
            type="button"
            disabled={loggingOut}
            onClick={() => void handleLogout()}
            className="flex min-h-[46px] w-full items-center gap-3 rounded-xl px-4 text-sm font-semibold text-[#15171c]/75 transition hover:bg-[#d71920]/10 hover:text-[#d71920] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d71920] disabled:cursor-wait disabled:opacity-60"
          >
            <LogOut size={19} strokeWidth={1.9} />
            <span>{loggingOut ? "Signing out…" : "Logout"}</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;