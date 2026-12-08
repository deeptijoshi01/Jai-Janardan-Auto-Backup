import { lazy, Suspense, useCallback, useEffect, useState } from "react";

import {
  BrowserRouter,
  Navigate,
  Outlet,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import Hero from "./components/common/Hero";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import WhyChooseAndHowItWorks from "./components/home/WhyChooseAndHowItWorks";
import PublicVehicleCard from "./components/vehicles/PublicVehicleCard";
import VehicleTypes from "./components/vehicles/VehicleTypes";

import { fallbackVehicles } from "./data/vehicleFallback";

import type { Vehicle } from "./types/vehicle";
import { API_BASE_URL } from "./config/api";

/* ================================================================ */
/* ADMIN IMPORTS                                                     */
/* ================================================================ */

import AdminLayout from "./admin/AdminLayout";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";
import AdminForgotPassword from "./pages/AdminForgotPassword";
import AdminResetPassword from "./pages/AdminResetPassword";
import AddVehicle from "./pages/AddVehicle";
import AllVehicles from "./pages/AllVehicles";
import AdminCategories from "./pages/Categories";
import AdminEnquiries from "./pages/Enquiries";
import AdminCustomers from "./pages/Customers";
import AdminSales from "./pages/Sales";
import AdminReports from "./pages/Reports";
import AdminSettings from "./pages/Settings";
import VehicleDetails from "./pages/VehicleDetails";

/* ================================================================ */
/* LAZY PUBLIC / ADMIN PAGES                                        */
/* ================================================================ */

const PublicVehicles = lazy(
  () => import("./pages/PublicVehicles")
);

const PublicVehicleDetails = lazy(
  () => import("./pages/PublicVehicleDetails")
);

const Finance = lazy(
  () => import("./pages/Finance")
);

const About = lazy(
  () => import("./pages/About")
);

const Contact = lazy(
  () => import("./pages/Contact")
);

const SellYourVehicle = lazy(
  () => import("./pages/SellYourVehicle")
);

const AdminSellRequests = lazy(
  () => import("./pages/AdminSellRequests")
);

/* ================================================================ */
/* API                                                               */
/* ================================================================ */

const VEHICLES_API_URL = `${API_BASE_URL}/vehicles`;

/* ================================================================ */
/* THEME                                                             */
/* Palette (from logo): red #d71920, red dark #b01017,               */
/* black #15171c, white #ffffff, grey #f4f5f7                        */
/* ================================================================ */

const fontCss = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap');
.home-sans { font-family: 'Inter', system-ui, sans-serif; }
.home-head { font-family: 'Archivo', 'Inter', system-ui, sans-serif; }
`;

const viewAllLinkClass =
  "group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-black/15 bg-white px-6 text-sm font-semibold text-[#15171c] shadow-sm transition-colors duration-200 hover:border-[#d71920] hover:bg-[#d71920] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d71920]";

/* ================================================================ */
/* PUBLIC PAGE LOADING                                               */
/* ================================================================ */

function PublicPageLoading() {
  return (
    <main
      aria-busy="true"
      className="flex min-h-[50vh] flex-col items-center bg-[#f4f5f7] px-4 pt-32 text-center text-sm font-medium text-[#15171c]/60"
    >
      <span
        aria-hidden="true"
        className="mb-4 h-8 w-8 animate-spin rounded-full border-[3px] border-[#d71920]/20 border-t-[#d71920]"
      />
      Loading vehicles...
    </main>
  );
}

/* ================================================================ */
/* BEST SELLER SKELETON                                              */
/* ================================================================ */

function BestSellerSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_2px_12px_rgba(21,23,28,0.05)]"
    >
      {/* Image */}

      <div className="aspect-[16/9] animate-pulse bg-[#eceef1]" />

      {/* Content */}

      <div className="space-y-3 p-4 sm:p-[18px]">
        {/* Category */}

        <div className="h-2.5 w-24 animate-pulse rounded bg-[#e4e6ea]" />

        {/* Title */}

        <div className="h-5 w-4/5 animate-pulse rounded bg-[#e4e6ea]" />

        {/* Subtitle */}

        <div className="h-3.5 w-3/5 animate-pulse rounded bg-[#eceef1]" />

        {/* Specs */}

        <div className="grid grid-cols-2 gap-2">
          <div className="h-7 animate-pulse rounded bg-[#f1f2f4]" />
          <div className="h-7 animate-pulse rounded bg-[#f1f2f4]" />
          <div className="h-7 animate-pulse rounded bg-[#f1f2f4]" />
          <div className="h-7 animate-pulse rounded bg-[#f1f2f4]" />
        </div>

        {/* Price */}

        <div className="border-t border-black/10 pt-3">
          <div className="h-3 w-20 animate-pulse rounded bg-[#eceef1]" />

          <div className="mt-2 h-6 w-28 animate-pulse rounded bg-[#e4e6ea]" />
        </div>

        {/* Button */}

        <div className="h-10 animate-pulse rounded-lg bg-[#e4e6ea]" />
      </div>
    </div>
  );
}

/* ================================================================ */
/* HOME                                                              */
/* ================================================================ */

function Home() {
  const [bestSellers, setBestSellers] =
    useState<Vehicle[]>([]);

  const [loadingBestSellers, setLoadingBestSellers] =
    useState(true);

  /* ============================================================ */
  /* LOAD BEST SELLERS                                             */
  /* ============================================================ */

  const loadBestSellers = useCallback(async () => {
    try {
      const response = await fetch(
        `${VEHICLES_API_URL}?bestSeller=true`,
        { cache: "no-store" }
      );

      const data =
        (await response.json()) as {
          success?: boolean;
          vehicles?: Vehicle[];
          message?: string;
        };

      const vehicles = Array.isArray(
        data.vehicles
      )
        ? data.vehicles
        : [];

      if (
        !response.ok ||
        !data.success ||
        vehicles.length === 0
      ) {
        setBestSellers(
          fallbackVehicles.slice(0, 6)
        );

        return;
      }

      setBestSellers(
        vehicles.slice(0, 6)
      );
    } catch (error) {
      console.error(
        "Best sellers fetch error:",
        error
      );

      setBestSellers(
        fallbackVehicles.slice(0, 6)
      );
    } finally {
      setLoadingBestSellers(false);
    }
  }, []);

  useEffect(() => {
    void loadBestSellers();
  }, [loadBestSellers]);

  useEffect(() => {
    const handleBestSellerUpdated = () => {
      setLoadingBestSellers(true);
      void loadBestSellers();
    };

    window.addEventListener(
      "best-seller-updated",
      handleBestSellerUpdated
    );

    return () => {
      window.removeEventListener(
        "best-seller-updated",
        handleBestSellerUpdated
      );
    };
  }, [loadBestSellers]);

  /* ============================================================ */
  /* VISIBLE BEST SELLERS                                          */
  /* ============================================================ */

  const visibleBestSellers =
    bestSellers.length > 0
      ? bestSellers
      : fallbackVehicles;

  /* ============================================================ */
  /* RETURN                                                         */
  /* ============================================================ */

  return (
    <>
      {/* ======================================================== */}
      {/* HERO                                                     */}
      {/* ======================================================== */}

      <Hero />

      {/* ======================================================== */}
      {/* VEHICLE TYPES                                             */}
      {/* ======================================================== */}

      <VehicleTypes />

      {/* ======================================================== */}
      {/* BEST SELLING VEHICLES                                     */}
      {/* ======================================================== */}

      {(loadingBestSellers ||
        visibleBestSellers.length > 0) && (
        <section
          aria-labelledby="best-selling-vehicles-heading"
          aria-busy={loadingBestSellers}
          className="home-sans relative overflow-hidden bg-white py-12 sm:py-16 lg:py-20"
        >
          <style>{fontCss}</style>

          {/* ==================================================== */}
          {/* CONTAINER                                             */}
          {/* ==================================================== */}

          <div className="relative mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
            {/* ================================================== */}
            {/* SECTION HEADER                                      */}
            {/* ================================================== */}

            <div className="mb-7 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
              {/* Heading */}

              <div className="max-w-2xl">
                {/* Eyebrow */}

                <div className="mb-2.5 flex items-center gap-2.5">
                  <span className="h-1 w-8 -skew-x-[28deg] bg-[#d71920]" />

                  <span className="text-xs font-semibold tracking-wide text-[#15171c]/65 sm:text-sm">
                    Our best sellers
                  </span>
                </div>

                {/* Heading */}

                <h2
                  id="best-selling-vehicles-heading"
                  className="home-head text-[1.75rem] font-extrabold leading-[1.1] tracking-tight text-[#15171c] sm:text-[2.25rem] lg:text-[2.6rem]"
                >
                  Best Selling{" "}
                  <span className="text-[#d71920]">Vehicles</span>
                </h2>

                {/* Description */}

                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#15171c]/65 sm:text-[15px]">
                  Top commercial vehicles selected for businesses.
                </p>
              </div>

              {/* ================================================= */}
              {/* VIEW ALL BUTTON                                    */}
              {/* ================================================= */}

              {!loadingBestSellers && (
                <Link
                  to="/vehicles"
                  className={`${viewAllLinkClass} hidden sm:inline-flex`}
                >
                  View All Vehicles

                  <span
                    aria-hidden="true"
                    className="text-[#d71920] transition-all duration-300 group-hover:translate-x-1 group-hover:text-white"
                  >
                    →
                  </span>
                </Link>
              )}
            </div>

            {/* ================================================== */}
            {/* BEST SELLER GRID                                    */}
            {/* ================================================== */}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
              {/* ================================================= */}
              {/* LOADING                                            */}
              {/* ================================================= */}

              {loadingBestSellers ? (
                Array.from(
                  { length: 4 },
                  (_, index) => (
                    <BestSellerSkeleton
                      key={index}
                    />
                  )
                )
              ) : (
                /* =============================================== */
                /* VEHICLES                                         */
                /* =============================================== */

                visibleBestSellers
                  .slice(0, 6)
                  .map((vehicle) => (
                    <PublicVehicleCard
                      key={vehicle._id}
                      vehicle={vehicle}
                      showBestSellerBadge
                      compact
                    />
                  ))
              )}
            </div>

            {/* ================================================== */}
            {/* MOBILE VIEW ALL                                     */}
            {/* ================================================== */}

            {!loadingBestSellers && (
              <div className="mt-8 flex justify-center sm:hidden">
                <Link
                  to="/vehicles"
                  className={`${viewAllLinkClass} w-full max-w-sm`}
                >
                  View All Vehicles

                  <span
                    aria-hidden="true"
                    className="text-[#d71920] transition-all duration-300 group-hover:translate-x-1 group-hover:text-white"
                  >
                    →
                  </span>
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ======================================================== */}
      {/* WHY CHOOSE + HOW IT WORKS                                */}
      {/* ======================================================== */}

      <WhyChooseAndHowItWorks />
    </>
  );
}

/* ================================================================ */
/* PUBLIC LAYOUT                                                     */
/* ================================================================ */

function PublicLayout() {
  return (
    <>
      <Navbar />

      <Outlet />

      <Footer />
    </>
  );
}

/* ================================================================ */
/* APP                                                               */
/* ================================================================ */

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ====================================================== */}
        {/* PUBLIC ROUTES                                          */}
        {/* ====================================================== */}

        <Route element={<PublicLayout />}>

          {/* Home */}

          <Route
            path="/"
            element={<Home />}
          />

          {/* Inventory */}

          <Route
            path="/vehicles"
            element={
              <Suspense
                fallback={
                  <PublicPageLoading />
                }
              >
                <PublicVehicles />
              </Suspense>
            }
          />

          {/* Vehicle Details */}

          <Route
            path="/vehicles/:vehicleId"
            element={
              <Suspense
                fallback={
                  <PublicPageLoading />
                }
              >
                <PublicVehicleDetails />
              </Suspense>
            }
          />

          {/* Sell Vehicle */}

          <Route
            path="/sell-your-vehicle"
            element={
              <Suspense
                fallback={
                  <PublicPageLoading />
                }
              >
                <SellYourVehicle />
              </Suspense>
            }
          />

          {/* Finance */}

          <Route
            path="/finance"
            element={
              <Suspense
                fallback={
                  <PublicPageLoading />
                }
              >
                <Finance />
              </Suspense>
            }
          />

          {/* About */}

          <Route
            path="/about"
            element={
              <Suspense
                fallback={
                  <PublicPageLoading />
                }
              >
                <About />
              </Suspense>
            }
          />

          {/* Contact */}

          <Route
            path="/contact"
            element={
              <Suspense
                fallback={
                  <PublicPageLoading />
                }
              >
                <Contact />
              </Suspense>
            }
          />

          {/* Legacy Sell Route */}

          <Route
            path="/sell"
            element={
              <Navigate
                to="/sell-your-vehicle"
                replace
              />
            }
          />
        </Route>

        {/* ====================================================== */}
        {/* ADMIN LOGIN                                             */}
        {/* ====================================================== */}

        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />
        <Route
          path="/admin/forgot-password"
          element={<AdminForgotPassword />}
        />
        <Route
          path="/admin/reset-password"
          element={<AdminResetPassword />}
        />

        {/* ====================================================== */}
        {/* ADMIN ROUTES                                            */}
        {/* ====================================================== */}

        <Route
          path="/admin"
          element={<AdminLayout />}
        >
          {/* Dashboard */}

          <Route
            index
            element={<AdminDashboard />}
          />

          {/* Vehicles */}

          <Route
            path="vehicles"
            element={<AllVehicles />}
          />

          <Route
            path="vehicles/add"
            element={<AddVehicle />}
          />

          {/* Sell Requests */}

          <Route
            path="sell-requests"
            element={
              <Suspense
                fallback={
                  <PublicPageLoading />
                }
              >
                <AdminSellRequests />
              </Suspense>
            }
          />

          {/* Vehicle Edit */}

          <Route
            path="vehicles/edit/:vehicleId"
            element={
              <VehicleDetails
                mode="edit"
              />
            }
          />

          {/* Vehicle View */}

          <Route
            path="vehicles/:vehicleId"
            element={
              <VehicleDetails
                mode="view"
              />
            }
          />

          {/* Categories */}

          <Route
            path="categories"
            element={<AdminCategories />}
          />

          {/* Enquiries */}

          <Route
            path="enquiries"
            element={<AdminEnquiries />}
          />

          {/* Customers */}

          <Route
            path="customers"
            element={<AdminCustomers />}
          />

          {/* Sales */}

          <Route
            path="sales"
            element={<AdminSales />}
          />

          {/* Reports */}

          <Route
            path="reports"
            element={<AdminReports />}
          />

          {/* Settings */}

          <Route
            path="settings"
            element={<AdminSettings />}
          />
        </Route>

        {/* ====================================================== */}
        {/* FALLBACK ROUTE                                          */}
        {/* ====================================================== */}

        <Route
          path="*"
          element={
            <Navigate
              to="/"
              replace
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;