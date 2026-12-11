import { useState, type ReactNode } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Coins,
  FileCheck2,
  FileText,
  HandCoins,
  Handshake,
  Info,
  Percent,
  ShieldCheck,
  Truck,
  Users,
  Wallet,
} from "lucide-react";

import financeBackground from "../assets/why_to_choose/finance.webp";
import topBackground from "../assets/fiance/top-bg.webp";

/* Finance partner logos (PNG: au, chola, hdb, shreram, tata_capital — rest are JPG) */
import auLogo from "../assets/fiance/finance_logo/au.png";
import blackBuckLogo from "../assets/fiance/finance_logo/black_buck.jpg";
import cholaLogo from "../assets/fiance/finance_logo/chola.png";
import dugarLogo from "../assets/fiance/finance_logo/dugar.jpg";
import equitasLogo from "../assets/fiance/finance_logo/equitas.jpg";
import hdbLogo from "../assets/fiance/finance_logo/hdb.png";
import idfcLogo from "../assets/fiance/finance_logo/idfc.jpg";
import kogtaLogo from "../assets/fiance/finance_logo/kogta.jpg";
import muthootLogo from "../assets/fiance/finance_logo/muthut_finance.jpg";
import shriramLogo from "../assets/fiance/finance_logo/shreram.png";
import skLogo from "../assets/fiance/finance_logo/sk.jpg";
import tataCapitalLogo from "../assets/fiance/finance_logo/tata_capital.png";
import tigerLogo from "../assets/fiance/finance_logo/tiger.jpg";
import vastuLogo from "../assets/fiance/finance_logo/vastu.jpg";

/* Palette (from logo): red #d71920 · red dark #b01017 · black #15171c · white · grey #f4f5f7 */

const fontCss = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap');
.fin-sans { font-family: 'Inter', system-ui, sans-serif; }
.fin-head { font-family: 'Archivo', 'Inter', system-ui, sans-serif; }
`;

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d71920]";

/* =========================================================
  FINANCE PROCESS
========================================================= */

const processSteps = [
  {
    number: "01",
    title: "Choose Your Vehicle",
    description: "Browse our available commercial vehicles and select the right one.",
    icon: Truck,
  },
  {
    number: "02",
    title: "Submit Finance Request",
    description: "Share basic personal and vehicle details.",
    icon: ClipboardCheck,
  },
  {
    number: "03",
    title: "Document Verification",
    description: "Our team helps coordinate the required documentation.",
    icon: FileCheck2,
  },
  {
    number: "04",
    title: "Approval & Purchase",
    description: "Once approved, complete the purchase and take delivery of your vehicle.",
    icon: CheckCircle2,
  },
];

/* =========================================================
  FINANCE OPTIONS
========================================================= */

const financeOptions = [
  {
    title: "Commercial Vehicle Finance",
    description: "Financing support for trucks, pickups, tippers and other commercial vehicles.",
    icon: Truck,
  },
  {
    title: "Used Vehicle Finance",
    description: "Financing assistance for eligible pre-owned commercial vehicles.",
    icon: HandCoins,
  },
  {
    title: "Flexible Repayment Options",
    description: "Choose a suitable loan amount and tenure based on your eligibility.",
    icon: Wallet,
  },
];

/* =========================================================
  FINANCE PARTNERS
========================================================= */

type FinancePartner = {
  name: string;
  type: string;
  logo: string;
};

const financePartners: FinancePartner[] = [
  { name: "Tata Capital", type: "Vehicle & Commercial Finance", logo: tataCapitalLogo },
  { name: "BlackBuck", type: "Commercial Vehicle Finance", logo: blackBuckLogo },
  { name: "Muthoot Finance", type: "Vehicle Finance", logo: muthootLogo },
  { name: "Kogta Finance", type: "Vehicle Finance", logo: kogtaLogo },
  { name: "Chola Finance", type: "Commercial Vehicle Finance", logo: cholaLogo },
  { name: "AU Finance", type: "Vehicle Finance", logo: auLogo },
  { name: "Tiger Finance", type: "Vehicle Finance", logo: tigerLogo },
  { name: "Vastu Finance", type: "Vehicle Finance", logo: vastuLogo },
  { name: "SK Finance", type: "Commercial Vehicle Finance", logo: skLogo },
  { name: "Shriram Finance", type: "Commercial Vehicle Finance", logo: shriramLogo },
  { name: "Dugar Finance", type: "Vehicle Finance", logo: dugarLogo },
  { name: "IDFC FIRST Bank", type: "Vehicle Finance", logo: idfcLogo },
  { name: "Equitas Small Finance Bank", type: "Vehicle Finance", logo: equitasLogo },
  { name: "HDB Financial Services", type: "Vehicle Finance", logo: hdbLogo },
];

const partnerCountLabel = `${financePartners.length}+`;

/* =========================================================
  EMI HIGHLIGHTS
========================================================= */

const emiHighlights = [
  { title: "Competitive Rates", description: "Financing options from leading partners", icon: ShieldCheck },
  { title: "Quick Approval", description: "Guided assistance throughout the process", icon: FileCheck2 },
  { title: "Multiple Lenders", description: `Choose from ${partnerCountLabel} trusted finance partners`, icon: Users },
  { title: "For All Commercial Vehicles", description: "Trucks, tippers, pickups and more", icon: Truck },
];

/* =========================================================
  ELIGIBILITY & DOCUMENTS
========================================================= */

const eligibilityItems = [
  "Valid identity proof",
  "Address proof",
  "Income / business details",
  "Vehicle details",
  "Credit assessment as applicable",
];

const documentItems = [
  "Aadhaar Card / PAN Card",
  "Address proof",
  "Bank statements",
  "Income / Business proof",
  "Vehicle documents",
];

/* =========================================================
  BENEFITS
========================================================= */

const financeBenefits = [
  { title: "Simple Process", description: "Less paperwork confusion with guided assistance.", icon: CheckCircle2 },
  { title: "Transparent Information", description: "Clear vehicle pricing and finance estimates.", icon: ShieldCheck },
  { title: "Vehicle-Focused Assistance", description: "Support specifically for commercial vehicle purchases.", icon: Truck },
  { title: "Faster Coordination", description: "One point of contact throughout the finance process.", icon: BriefcaseBusiness },
];

/* =========================================================
  FAQ
========================================================= */

const faqs = [
  {
    question: "Can I finance a used commercial vehicle?",
    answer: "Finance may be available for eligible pre-owned commercial vehicles. Vehicle age, condition, lender criteria and your applicant profile can affect eligibility.",
  },
  {
    question: "How much down payment is required?",
    answer: "The required down payment varies by vehicle, lender and applicant profile. Use the calculator above to explore an estimate with different down-payment amounts.",
  },
  {
    question: "What documents are required?",
    answer: "Common documents include identity and address proof, bank statements, income or business details, and vehicle documents. Exact requirements may vary.",
  },
  {
    question: "Can I calculate my EMI before selecting a vehicle?",
    answer: "Yes. The calculator provides an illustrative estimate using the vehicle price, down payment, annual interest rate and loan tenure you enter.",
  },
  {
    question: "How long does finance approval take?",
    answer: "Processing time depends on the lender, document verification and applicant profile. A specific timeline can only be confirmed once a request is reviewed.",
  },
  {
    question: "Is finance available for all vehicles?",
    answer: "Availability depends on the vehicle and the lender's criteria. Eligibility is assessed by the lender for each vehicle and applicant.",
  },
];

/* =========================================================
  MAIN COMPONENT
========================================================= */

export default function Finance() {
  const [vehiclePrice, setVehiclePrice] = useState<string>("");
  const [downPayment, setDownPayment] = useState<string>("");
  const [interestRate, setInterestRate] = useState<string>("");
  const [tenure, setTenure] = useState<string>("");
  const [tenureUnit, setTenureUnit] = useState<"months" | "years">("months");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const price = Number(vehiclePrice) || 0;
  const down = Number(downPayment) || 0;
  const rate = Number(interestRate) || 0;
  const months = Math.round((Number(tenure) || 0) * (tenureUnit === "years" ? 12 : 1));

  const principal = Math.max(0, price - down);
  const monthlyRate = rate / 100 / 12;

  const monthlyEmi =
    principal <= 0 || months <= 0
      ? 0
      : monthlyRate === 0
        ? principal / months
        : (principal * monthlyRate * (1 + monthlyRate) ** months) / ((1 + monthlyRate) ** months - 1);

  const totalPayable = monthlyEmi * months;
  const totalInterest = Math.max(0, totalPayable - principal);

  const downPaymentInvalid = price > 0 && down >= price;
  const maxTenure = tenureUnit === "years" ? 7 : 84;

  const tenureLabel =
    months > 0
      ? `${months} months${months % 12 === 0 ? ` (${months / 12} ${months === 12 ? "year" : "years"})` : ""}`
      : "—";

  const currency = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number.isFinite(amount) ? amount : 0);

  const updateVehiclePrice = (value: string) => {
    if (value === "") return setVehiclePrice("");
    if (!Number.isFinite(Number(value))) return;
    setVehiclePrice(value);
  };

  const updateDownPayment = (value: string) => {
    if (value === "") return setDownPayment("");
    const numericValue = Number(value);
    if (!Number.isFinite(numericValue)) return;
    if (price > 0 && numericValue > price) return setDownPayment(vehiclePrice);
    setDownPayment(value);
  };

  const updateInterestRate = (value: string) => {
    if (value === "") return setInterestRate("");
    const numericValue = Number(value);
    if (!Number.isFinite(numericValue)) return;
    if (numericValue > 30) return setInterestRate("30");
    setInterestRate(value);
  };

  const updateTenure = (value: string) => {
    if (value === "") return setTenure("");
    const numericValue = Number(value);
    if (!Number.isFinite(numericValue)) return;
    if (numericValue > maxTenure) return setTenure(String(maxTenure));
    setTenure(value);
  };

  const switchTenureUnit = (unit: "months" | "years") => {
    if (unit === tenureUnit) return;
    if (tenure !== "") {
      const n = Number(tenure);
      if (Number.isFinite(n)) {
        const converted = unit === "years" ? n / 12 : n * 12;
        const limit = unit === "years" ? 7 : 84;
        setTenure(String(Math.min(limit, Math.round(converted * 100) / 100)));
      }
    }
    setTenureUnit(unit);
  };

  const applyDownPercent = (percent: number) => {
    if (price <= 0) return;
    setDownPayment(String(Math.round((price * percent) / 100)));
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const inputClass =
    "h-14 w-full rounded-xl border border-black/15 bg-[#f4f5f7] px-4 text-base font-semibold text-[#15171c] outline-none transition-all duration-200 focus:border-[#d71920] focus:bg-white focus:ring-4 focus:ring-[#d71920]/10 appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none sm:h-[56px] sm:text-sm";

  return (
    <main className="fin-sans overflow-x-hidden bg-white pb-16 text-[#15171c]">
      <style>{fontCss}</style>

      {/* HERO */}
      <section className="bg-white">
        {/* space under the fixed navbar */}
        <div className="h-[72px] bg-white lg:h-[84px]" aria-hidden="true" />

        {/* Mobile / Tablet */}
        <div className="lg:hidden">
          <div className="px-4 pb-6 pt-8 sm:px-6 sm:pt-10">
            <HeroContent />
          </div>
          <div className="relative">
            <img
              src={topBackground}
              alt="Row of commercial trucks"
              className="h-60 w-full object-cover object-[75%_center] sm:h-96"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white to-transparent" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
          </div>
        </div>

        {/* Desktop */}
        <div className="relative hidden min-h-[440px] items-center lg:flex xl:min-h-[480px]">
          <div className="absolute inset-y-0 right-0 w-[55%] overflow-hidden">
            <img src={topBackground} alt="Row of commercial trucks" className="h-full w-full object-cover object-[68%_center]" />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,#ffffff_0%,rgba(255,255,255,0.85)_16%,rgba(255,255,255,0.35)_42%,rgba(255,255,255,0)_70%)]" />
          </div>
          <div className="relative z-10 w-full px-10 py-12 xl:px-16">
            <div className="mx-auto max-w-[1320px]">
              <div className="max-w-[50%] xl:max-w-[52%]">
                <HeroContent />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINANCE PARTNERS */}
      <section id="finance-partners" className="bg-[#f4f5f7] px-4 pb-12 pt-12 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>Our finance network</Eyebrow>
              <h2 className="fin-head mt-3 text-[1.75rem] font-extrabold tracking-tight text-[#15171c] sm:text-4xl">
                Our Finance Partners
              </h2>
            </div>
            <div className="flex items-center gap-3 sm:text-right">
              <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#d71920]/10 text-[#d71920] sm:flex">
                <Handshake size={24} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <div>
                <p className="fin-head text-base font-bold text-[#d71920] sm:text-lg">
                  {partnerCountLabel} Trusted Finance Partners
                </p>
                <p className="mt-1 text-xs text-[#15171c]/60 sm:text-sm">
                  Explore financing options from leading lenders.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 min-[560px]:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
            {financePartners.map((partner) => (
              <PartnerCard key={partner.name} partner={partner} />
            ))}
          </div>

          <div className="mt-10 flex items-center gap-4">
            <span className="hidden h-px flex-1 bg-black/10 sm:block" aria-hidden="true" />
            <p className="flex items-start gap-2 text-xs leading-5 text-[#15171c]/55 sm:items-center sm:text-center">
              <Info size={15} className="mt-0.5 shrink-0 text-[#d71920] sm:mt-0" aria-hidden="true" />
              Finance availability, interest rates, loan amount, tenure and approval are subject to the respective lender's terms, policies and applicant eligibility.
            </p>
            <span className="hidden h-px flex-1 bg-black/10 sm:block" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* EMI CALCULATOR */}
      <section
        id="emi-calculator"
        className="relative isolate scroll-mt-24 overflow-hidden bg-white px-4 pb-16 pt-14 sm:px-6 sm:pt-16 lg:px-10"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(215,25,32,0.10)_0%,rgba(215,25,32,0)_70%)]" />
          <div className="absolute -left-20 bottom-10 h-[350px] w-[350px] rounded-full bg-[radial-gradient(circle,rgba(21,23,28,0.06)_0%,rgba(21,23,28,0)_70%)]" />
        </div>

        <div className="mx-auto max-w-[1320px]">
          <div className="mb-8 max-w-2xl sm:mb-10">
            <Eyebrow>Plan smart</Eyebrow>
            <h2 className="fin-head mt-3 text-[2rem] font-extrabold leading-[1.1] tracking-tight text-[#15171c] sm:text-5xl lg:text-[3.25rem]">
              Estimate Your <span className="text-[#d71920]">EMI</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-[#15171c]/65 sm:text-base sm:leading-7">
              Get an approximate EMI for your commercial vehicle. Adjust the values to find a plan that suits your business needs.
            </p>
          </div>

          {/* Calculator Card */}
          <div className="overflow-hidden rounded-[24px] border border-black/10 bg-white shadow-[0_30px_80px_-24px_rgba(21,23,28,0.35)] sm:rounded-[28px]">
            <div className="grid lg:grid-cols-[1.1fr_0.9fr]">

              {/* Left Input Panel */}
              <div className="flex flex-col bg-white p-5 sm:p-8 lg:p-10">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#d71920] text-white shadow-md shadow-[#d71920]/30 sm:h-14 sm:w-14">
                    <Calculator size={24} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="fin-head text-xl font-bold leading-tight text-[#15171c] sm:text-2xl">
                      Calculate Your EMI
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-[#15171c]/60 sm:text-sm">
                      Enter the vehicle details to get an estimated monthly EMI.
                    </p>
                  </div>
                </div>

                <div className="mt-8 grid gap-x-5 gap-y-6 min-[480px]:grid-cols-2">
                  <CalculatorField
                    label="Vehicle Price"
                    value={vehiclePrice}
                    onChange={updateVehiclePrice}
                    placeholder="Enter vehicle price"
                    className={inputClass}
                    prefix="₹"
                    hint={price > 0 ? currency(price) : "Total on-road price of the vehicle"}
                  />
                  <CalculatorField
                    label="Down Payment"
                    value={downPayment}
                    onChange={updateDownPayment}
                    placeholder="Enter down payment"
                    className={inputClass}
                    prefix="₹"
                    error={downPaymentInvalid}
                    hint={
                      downPaymentInvalid
                        ? "Down payment must be less than the vehicle price"
                        : price > 0 && down > 0
                          ? `${Math.round((down / price) * 100)}% of vehicle price`
                          : "Amount you pay upfront"
                    }
                  />
                  <CalculatorField
                    label="Interest Rate (Per Annum)"
                    value={interestRate}
                    onChange={updateInterestRate}
                    placeholder="Enter interest rate"
                    className={inputClass}
                    prefix={<Percent size={15} strokeWidth={2.4} aria-hidden="true" />}
                    suffix="%"
                    step="0.1"
                    hint="Up to 30% per annum"
                  />
                  <CalculatorField
                    label="Loan Tenure"
                    value={tenure}
                    onChange={updateTenure}
                    placeholder={tenureUnit === "years" ? "Enter tenure in years" : "Enter tenure in months"}
                    className={inputClass}
                    prefix={<CalendarDays size={16} strokeWidth={2} aria-hidden="true" />}
                    suffix={tenureUnit === "years" ? "Years" : "Months"}
                    step={tenureUnit === "years" ? "0.5" : "1"}
                    hint={`Up to ${maxTenure} ${tenureUnit}`}
                    labelAction={
                      <span role="group" aria-label="Tenure unit" className="inline-flex rounded-full border border-black/10 bg-[#f4f5f7] p-0.5">
                        {(["months", "years"] as const).map((unit) => (
                          <button
                            key={unit}
                            type="button"
                            aria-pressed={tenureUnit === unit}
                            onClick={() => switchTenureUnit(unit)}
                            className={`rounded-full px-3 py-1.5 text-[11px] font-bold capitalize transition ${focusRing} ${
                              tenureUnit === unit
                                ? "bg-[#15171c] text-white shadow-sm"
                                : "text-[#15171c]/60 hover:text-[#15171c]"
                            }`}
                          >
                            {unit}
                          </button>
                        ))}
                      </span>
                    }
                  />
                </div>

                {/* Quick Select */}
                <div className="mt-8 grid gap-6">
                  <div>
                    <p className="text-[13px] font-semibold text-[#15171c]">
                      Quick down payment
                      {price <= 0 && (
                        <span className="ml-2 text-[11px] font-medium text-[#15171c]/50">
                          Enter vehicle price first
                        </span>
                      )}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {[10, 20, 30, 40].map((percent) => {
                        const active = price > 0 && down > 0 && Math.round((price * percent) / 100) === down;
                        return (
                          <button
                            key={percent}
                            type="button"
                            disabled={price <= 0}
                            aria-pressed={active}
                            onClick={() => applyDownPercent(percent)}
                            className={`min-h-11 rounded-full border px-5 text-xs font-bold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-40 ${focusRing} ${
                              active
                                ? "border-[#d71920] bg-[#d71920] text-white shadow-sm"
                                : "border-black/15 bg-white text-[#15171c]/70 enabled:hover:border-[#d71920] enabled:hover:text-[#d71920]"
                            }`}
                          >
                            {percent}%
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="text-[13px] font-semibold text-[#15171c]">Quick tenure select</p>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {(tenureUnit === "months" ? [12, 24, 36, 48, 60, 72] : [1, 2, 3, 4, 5, 6, 7]).map((value) => {
                        const active = tenure === String(value);
                        return (
                          <button
                            key={value}
                            type="button"
                            aria-pressed={active}
                            onClick={() => updateTenure(String(value))}
                            className={`min-h-11 rounded-full border px-4 text-xs font-bold transition-all duration-200 ${focusRing} ${
                              active
                                ? "border-[#d71920] bg-[#d71920] text-white shadow-sm"
                                : "border-black/15 bg-white text-[#15171c]/70 hover:border-[#d71920] hover:text-[#d71920]"
                            }`}
                          >
                            {value} {tenureUnit === "months" ? "months" : value === 1 ? "year" : "years"}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Note */}
                <div className="mt-auto pt-8">
                  <div className="flex items-start gap-3 rounded-xl border border-black/10 bg-[#f4f5f7] px-4 py-4">
                    <Info size={20} strokeWidth={1.7} className="mt-0.5 shrink-0 text-[#d71920]" aria-hidden="true" />
                    <p className="text-xs leading-5 text-[#15171c]/65 sm:text-[13px] sm:leading-6">
                      This is an illustrative estimate only. Actual rates, eligibility, tenure, charges and approval depend on the lender and applicant profile.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right EMI Result Panel */}
              <div className="relative flex flex-col overflow-hidden bg-[#15171c] p-5 text-white sm:p-8 lg:p-10">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                  <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(215,25,32,0.40)_0%,rgba(215,25,32,0)_70%)]" />
                  <div className="absolute -left-10 bottom-0 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(176,16,23,0.30)_0%,rgba(176,16,23,0)_70%)]" />
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2240%22 height=%2240%22 viewBox=%220 0 40 40%22 fill=%22none%22><circle cx=%221%22 cy=%221%22 r=%221%22 fill=%22rgba(255,255,255,0.04)%22/></svg>')]" />
                </div>

                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-center gap-2.5 text-[#ff5a62]">
                    <Coins size={20} strokeWidth={1.8} aria-hidden="true" />
                    <p className="text-sm font-semibold">
                      Your estimated EMI
                    </p>
                  </div>

                  <p
                    className="fin-head mt-4 flex flex-wrap items-baseline gap-x-2 text-[2.6rem] font-extrabold leading-none tracking-tight text-white sm:text-[3.25rem]"
                    aria-live="polite"
                  >
                    {currency(monthlyEmi)}
                    <span className="text-sm font-medium tracking-normal text-white/55 sm:text-base">
                      / month
                    </span>
                  </p>

                  {/* Breakdown Bar */}
                  <div className="mt-7">
                    <div
                      className="flex h-3 w-full overflow-hidden rounded-full bg-white/10"
                      role="img"
                      aria-label="Principal versus interest split"
                    >
                      {totalPayable > 0 && (
                        <>
                          <div
                            className="h-full bg-[#d71920] transition-all duration-500 ease-out"
                            style={{ width: `${(principal / totalPayable) * 100}%` }}
                          />
                          <div
                            className="h-full bg-white/70 transition-all duration-500 ease-out"
                            style={{ width: `${(totalInterest / totalPayable) * 100}%` }}
                          />
                        </>
                      )}
                    </div>

                    <div className="mt-3 flex items-center justify-between text-[11px] text-white/70">
                      <span className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#d71920]" aria-hidden="true" />
                        Principal
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-white/70" aria-hidden="true" />
                        Interest
                      </span>
                    </div>

                    {totalPayable <= 0 && (
                      <p className={`mt-4 text-xs leading-5 ${downPaymentInvalid ? "text-[#ff8a90]" : "text-white/55"}`}>
                        {downPaymentInvalid
                          ? "Your down payment covers the full vehicle price, so no loan is needed. Reduce the down payment to see an EMI."
                          : "Fill in all four fields to see your monthly EMI and full payment breakdown."}
                      </p>
                    )}
                  </div>

                  {/* Summary */}
                  <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5">
                    <SummaryItem
                      label="Vehicle Price"
                      value={price > 0 ? currency(price) : "—"}
                    />
                    <SummaryItem
                      label="Down Payment"
                      value={down > 0 ? currency(down) : "—"}
                    />
                    <SummaryItem
                      label="Loan Amount"
                      value={principal > 0 ? currency(principal) : "—"}
                    />
                    <SummaryItem
                      label="Loan Tenure"
                      value={tenureLabel}
                    />
                    <SummaryItem
                      label="Total Interest"
                      value={totalInterest > 0 ? currency(totalInterest) : "—"}
                    />
                    <SummaryItem
                      label="Total Payable"
                      value={totalPayable > 0 ? currency(totalPayable) : "—"}
                      emphasized
                    />
                  </div>

                  {/* CTA */}
                  <button
                    type="button"
                    onClick={() => scrollTo("finance-assistance")}
                    className="mt-auto inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-[#d71920] px-5 py-3 text-sm font-bold text-white shadow-[0_10px_25px_-10px_rgba(215,25,32,0.7)] transition-all duration-200 hover:bg-[#b01017] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    style={{ marginTop: "2.5rem" }}
                  >
                    Get Finance Assistance
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Highlight Strip */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {emiHighlights.map(({ title, description, icon: Icon }, index) => (
              <div
                key={title}
                className={`flex items-start gap-4 lg:px-6 ${
                  index === 0 ? "lg:pl-0" : "lg:border-l lg:border-black/10"
                }`}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#d71920]/10 text-[#d71920] sm:h-14 sm:w-14">
                  <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="fin-head text-base font-bold leading-snug text-[#15171c] sm:text-[17px]">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm leading-5 text-[#15171c]/60">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Assistance */}
          <div
            id="finance-assistance"
            className="mt-10 scroll-mt-28 rounded-2xl border-l-4 border-[#d71920] bg-[#f4f5f7] px-5 py-5 sm:px-8 sm:py-6"
          >
            <p className="text-sm font-semibold text-[#15171c]">
              Need help understanding your estimate?
            </p>
            <p className="mt-1 text-sm leading-6 text-[#15171c]/60">
              Keep your vehicle price, down payment and estimated EMI handy when discussing finance options with our team.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-y border-black/10 bg-[#f4f5f7] px-4 py-14 sm:px-6 sm:py-16 lg:px-10">
        <div className="mx-auto max-w-[1320px]">
          <SectionHeading
            eyebrow="How it works"
            title="How Vehicle Finance Works"
            description="A simple and transparent process to get you on the road."
          />
          <div className="relative mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {processSteps.map(({ number, title, description, icon: Icon }, index) => (
              <div key={number} className="relative flex gap-4 lg:block">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#d71920] text-white shadow-md shadow-[#d71920]/30 lg:h-14 lg:w-14">
                  <Icon size={22} strokeWidth={1.8} />
                </span>
                {index < processSteps.length - 1 && (
                  <ArrowRight size={19} className="absolute right-2 top-4 hidden text-[#d71920]/60 lg:block" />
                )}
                <div className="lg:mt-5">
                  <p className="text-xs font-bold text-[#d71920]">
                    Step {number}
                  </p>
                  <h3 className="fin-head mt-1 text-lg font-bold text-[#15171c]">
                    {title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-[#15171c]/60">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINANCE OPTIONS */}
      <section className="bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-10">
        <div className="mx-auto max-w-[1320px]">
          <SectionHeading
            eyebrow="Finance options"
            title="Flexible Finance Solutions"
            description="Choose the right finance option based on your business needs."
          />
          <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 lg:grid-cols-3">
            {financeOptions.map(({ title, description, icon: Icon }) => (
              <article
                key={title}
                className="group flex gap-4 rounded-2xl border border-black/10 bg-white p-5 shadow-[0_8px_30px_-20px_rgba(21,23,28,0.45)] transition-all duration-300 hover:border-[#d71920] hover:shadow-[0_15px_40px_-20px_rgba(215,25,32,0.4)] sm:p-7"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#d71920]/10 text-[#d71920] transition-colors duration-300 group-hover:bg-[#d71920] group-hover:text-white">
                  <Icon size={22} strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="fin-head text-lg font-bold text-[#15171c]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#15171c]/60">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ELIGIBILITY + WHY US */}
      <section className="border-y border-black/10 bg-[#f4f5f7] px-4 py-14 sm:px-6 sm:py-16 lg:px-10">
        <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <div>
            <SectionHeading
              eyebrow="Eligibility & documents"
              title="Basic Eligibility and Documents"
              description="Keep these documents ready to make your finance process smoother."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-6">
              <ChecklistCard title="Basic Eligibility" items={eligibilityItems} />
              <ChecklistCard title="Common Documents" items={documentItems} />
            </div>
            <p className="mt-5 rounded-lg bg-white px-4 py-3 text-xs leading-5 text-[#15171c]/60">
              Exact requirements may vary depending on the lender and applicant profile.
            </p>
          </div>

          <div className="rounded-3xl border border-black/10 bg-white p-5 shadow-sm sm:p-8">
            <Eyebrow>Why finance with us</Eyebrow>
            <h2 className="fin-head mt-2 text-2xl font-extrabold tracking-tight text-[#15171c] sm:text-3xl">
              Why Finance With Us?
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#15171c]/60">
              A better financing experience for your business vehicles.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {financeBenefits.map(({ title, description, icon: Icon }) => (
                <div key={title} className="flex gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#d71920]/10 text-[#d71920]">
                    <Icon size={18} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[#15171c]">{title}</h3>
                    <p className="mt-1 text-xs leading-5 text-[#15171c]/60">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Frequently asked questions"
            title="FAQ"
            description="Here are some common questions about vehicle finance."
          />
          <div className="mt-8 divide-y divide-black/10 overflow-hidden rounded-2xl border border-black/10 bg-white">
            {faqs.map(({ question, answer }, index) => {
              const isOpen = openFaq === index;
              const answerId = `finance-faq-answer-${index}`;
              return (
                <div key={question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className={`flex min-h-16 w-full items-center justify-between gap-4 px-4 py-4 text-left text-sm font-semibold transition hover:text-[#d71920] sm:px-5 ${focusRing} ${
                      isOpen ? "text-[#d71920]" : "text-[#15171c]"
                    }`}
                  >
                    {question}
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-[#d71920] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    id={answerId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 pb-5 text-sm leading-6 text-[#15171c]/65 sm:px-5">
                        {answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section
        className="relative isolate overflow-hidden bg-[#15171c] bg-cover bg-center px-4 py-14 text-white sm:px-6 sm:py-20 lg:px-10"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(21, 23, 28, 0.96), rgba(21, 23, 28, 0.78)), url("${financeBackground}")`,
        }}
      >
        <div aria-hidden="true" className="absolute -right-24 top-0 -z-10 hidden h-full w-64 -skew-x-[28deg] bg-gradient-to-b from-[#d71920] to-[#b01017] opacity-90 sm:block" />
        <div className="mx-auto flex max-w-[1320px] flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <span className="h-1 w-6 -skew-x-[28deg] bg-[#d71920]" />
              <p className="text-sm font-semibold text-white/85">
                Get started today
              </p>
            </div>
            <h2 className="fin-head mt-3 text-[1.75rem] font-extrabold leading-tight tracking-tight sm:text-4xl">
              Ready to <span className="text-[#ff3d46]">finance</span> your next vehicle?
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/75 sm:text-base">
              Let our team help you understand your finance options and get an estimated EMI.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:min-w-[220px]">
            <button
              type="button"
              onClick={() => scrollTo("emi-calculator")}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#d71920] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#d71920]/30 transition-all duration-200 hover:bg-[#b01017] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Calculate EMI
              <ArrowRight size={16} />
            </button>
            <button
              type="button"
              onClick={() => scrollTo("finance-assistance")}
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/60 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white hover:text-[#15171c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Talk to Finance Team
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

/* =========================================================
  EYEBROW
========================================================= */

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="h-1 w-7 -skew-x-[28deg] bg-[#d71920]" aria-hidden="true" />
      <p className="text-xs font-semibold tracking-wide text-[#15171c]/65 sm:text-sm">
        {children}
      </p>
    </div>
  );
}

/* =========================================================
  HERO CONTENT
========================================================= */

function HeroContent() {
  return (
    <div>
      <Eyebrow>Finance partners</Eyebrow>
      <h1 className="fin-head mt-4 text-[2.1rem] font-extrabold leading-[1.08] tracking-tight text-[#15171c] sm:text-6xl lg:text-5xl xl:text-[3.75rem]">
        Vehicle Finance
        <span className="block text-[#d71920]">Made Simple</span>
      </h1>
      <p className="mt-4 max-w-md text-sm leading-6 text-[#15171c]/70 sm:mt-5 sm:text-base sm:leading-7">
        We can help you explore suitable financing options through our finance partners, subject to lender eligibility and approval.
      </p>
      <div className="mt-7 grid grid-cols-3 gap-2 sm:mt-8 sm:flex sm:flex-nowrap sm:items-center sm:gap-0">
        <HeroStat icon={Users} title={partnerCountLabel} label="Finance Partners" />
        <HeroStat icon={FileText} title="Flexible" label="Options" divider />
        <HeroStat icon={Truck} title="Commercial" label="Vehicle Finance" divider />
      </div>
    </div>
  );
}

/* =========================================================
  HERO STAT
========================================================= */

function HeroStat({
  icon: Icon,
  title,
  label,
  divider = false,
}: {
  icon: typeof Users;
  title: string;
  label: string;
  divider?: boolean;
}) {
  return (
    <div
      className={`flex min-w-0 flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3 ${
        divider ? "sm:ml-5 sm:border-l sm:border-black/15 sm:pl-5 xl:ml-6 xl:pl-6" : ""
      }`}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#d71920] text-white shadow-md shadow-[#d71920]/25 sm:h-11 sm:w-11 xl:h-12 xl:w-12">
        <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
      </span>
      <div className="min-w-0 sm:whitespace-nowrap">
        <p className="fin-head text-base font-bold leading-tight text-[#15171c] sm:text-lg xl:text-xl">
          {title}
        </p>
        <p className="text-[11px] leading-4 text-[#15171c]/60 sm:text-[13px] xl:text-sm">
          {label}
        </p>
      </div>
    </div>
  );
}

/* =========================================================
  PARTNER CARD
========================================================= */

function PartnerCard({ partner }: { partner: FinancePartner }) {
  const { name, type, logo } = partner;
  return (
    <article className="relative flex min-h-[100px] items-center gap-3 overflow-hidden rounded-2xl border border-black/10 bg-white p-4 shadow-[0_6px_20px_-18px_rgba(21,23,28,0.5)] transition-all duration-300 hover:border-[#d71920] hover:shadow-[0_12px_30px_-18px_rgba(215,25,32,0.4)] sm:min-h-[108px] sm:gap-4 sm:p-5">
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,transparent_70%,rgba(215,25,32,0.07)_100%)]" />
      <div className="relative flex h-16 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white sm:h-[72px] sm:w-28">
        {logo ? (
          <img src={logo} alt={`${name} logo`} loading="lazy" className="h-full w-full object-contain" />
        ) : (
          <span className="fin-head text-xl font-bold text-[#d71920]">
            {name.slice(0, 2).toUpperCase()}
          </span>
        )}
      </div>
      <div className="relative min-w-0 flex-1">
        <h3 className="fin-head text-[15px] font-bold leading-tight text-[#15171c] sm:text-base">
          {name}
        </h3>
        <p className="mt-1 text-xs leading-4 text-[#15171c]/60 sm:text-[13px] sm:leading-5">
          {type}
        </p>
      </div>
    </article>
  );
}

/* =========================================================
  CALCULATOR FIELD
========================================================= */

function CalculatorField({
  label,
  value,
  onChange,
  placeholder,
  prefix,
  suffix,
  className,
  step = "1",
  hint,
  error = false,
  labelAction,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  prefix?: ReactNode;
  suffix?: string;
  className: string;
  step?: string;
  hint?: string;
  error?: boolean;
  labelAction?: ReactNode;
}) {
  return (
    <label className="block min-w-0">
      <span className="mb-2 flex min-h-7 items-center justify-between gap-2">
        <span className="text-[13px] font-semibold text-[#15171c]">{label}</span>
        {labelAction}
      </span>
      <span className="relative block">
        {prefix && (
          <span className="pointer-events-none absolute inset-y-0 left-2.5 flex items-center">
            <span className="flex h-9 min-w-9 items-center justify-center rounded-lg bg-[#d71920]/10 px-2 text-sm font-bold text-[#d71920]">
              {prefix}
            </span>
          </span>
        )}
        <input
          type="number"
          inputMode="decimal"
          value={value}
          placeholder={placeholder}
          step={step}
          min={0}
          aria-invalid={error}
          onChange={(event) => onChange(event.target.value)}
          className={`${className} ${prefix ? "pl-16" : ""} ${
            suffix ? "pr-20" : ""
          } ${error ? "!border-[#d71920] !ring-4 !ring-[#d71920]/10" : ""} placeholder:font-medium placeholder:text-[#15171c]/35`}
        />
        {suffix && (
          <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-xs font-medium text-[#15171c]/50">
            {suffix}
          </span>
        )}
      </span>
      {hint && (
        <span
          className={`mt-2 block text-[11px] leading-4 ${
            error ? "font-semibold text-[#d71920]" : "text-[#15171c]/50"
          }`}
        >
          {hint}
        </span>
      )}
    </label>
  );
}

/* =========================================================
  SUMMARY ITEM
========================================================= */

function SummaryItem({
  label,
  value,
  emphasized = false,
}: {
  label: string;
  value: string;
  emphasized?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-1 ${emphasized ? "col-span-2 mt-2 border-t border-white/15 pt-5" : ""}`}>
      <span className={`text-xs font-medium ${emphasized ? "text-[#ff5a62]" : "text-white/55"}`}>
        {label}
      </span>
      <span
        className={`fin-head font-bold tabular-nums ${
          emphasized ? "text-2xl text-white" : "text-base text-white sm:text-lg"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

/* =========================================================
  SECTION HEADING
========================================================= */

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-2xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="fin-head mt-2.5 text-2xl font-extrabold tracking-tight text-[#15171c] sm:text-3xl">
        {title}
      </h2>
      <p className="mt-2 text-sm leading-6 text-[#15171c]/65 sm:text-base">
        {description}
      </p>
    </div>
  );
}

/* =========================================================
  CHECKLIST CARD
========================================================= */

function ChecklistCard({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm sm:p-6">
      <h3 className="fin-head text-lg font-bold text-[#15171c]">
        {title}
      </h3>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2.5 text-sm leading-5 text-[#15171c]/70"
          >
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#d71920] text-white">
              <Check size={12} strokeWidth={3} />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}