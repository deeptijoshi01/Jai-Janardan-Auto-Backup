import { useCallback, useEffect, useState } from "react";
import { AlertCircle, Loader2, MessageSquare, Phone, RefreshCw } from "lucide-react";
import { adminFetch } from "../services/adminAuth";
import { API_BASE_URL } from "../config/api";

interface Enquiry {
  _id: string;
  name: string;
  phone: string;
  interest: string;
  message: string;
  status: "New" | "Contacted" | "Interested";
  createdAt: string;
}

const API_URL = `${API_BASE_URL}/enquiries`;

/* Status badge colours (UI only) */
const statusStyles: Record<Enquiry["status"], string> = {
  New: "bg-[#d71920]/[0.08] text-[#b5141a] ring-[#d71920]/20",
  Contacted: "bg-neutral-100 text-neutral-700 ring-neutral-200",
  Interested: "bg-emerald-50 text-emerald-800 ring-emerald-200",
};

const Enquiries = () => {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadEnquiries = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await adminFetch(API_URL, { cache: "no-store" });
      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
        enquiries?: Enquiry[];
      } | null;
      if (!response.ok || !data?.success || !Array.isArray(data.enquiries)) {
        throw new Error(data?.message || "Unable to load enquiries.");
      }
      setEnquiries(data.enquiries);
    } catch (loadError) {
      console.error("Enquiries page API error:", loadError);
      setError(
        loadError instanceof Error ? loadError.message : "Unable to load enquiries."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(loadEnquiries);
  }, [loadEnquiries]);

  return (
    <section className="mx-auto max-w-6xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#d71920]">
            <span
              className="h-[3px] w-6 shrink-0 rounded-full bg-[#d71920]"
              aria-hidden="true"
            />
            Customer messages
          </p>
          <h1 className="mt-2 text-[1.65rem] font-extrabold leading-tight tracking-tight text-[#17171a] sm:text-4xl">
            Enquiries
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[#62666f]">
            Recent messages submitted through the Jai Janardan Auto contact form.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void loadEnquiries()}
          disabled={loading}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#e4e4e7] bg-white px-4 text-sm font-semibold text-[#17171a] transition hover:border-[#17171a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d71920] disabled:opacity-60 sm:w-auto"
        >
          {loading ? (
            <Loader2 size={16} className="animate-spin text-[#d71920]" />
          ) : (
            <RefreshCw size={16} className="text-[#d71920]" />
          )}
          Refresh
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 sm:mt-6">
          <AlertCircle size={18} className="mt-0.5 shrink-0" /> {error}
        </p>
      )}

      <div className="mt-5 overflow-hidden rounded-2xl border border-[#e7e7ea] bg-white shadow-[0_2px_8px_rgba(23,23,26,0.05)] sm:mt-6">
        <div className="h-[3px] bg-[#d71920]" aria-hidden="true" />
        {loading ? (
          <div className="flex min-h-48 items-center justify-center gap-3 text-sm text-[#62666f]">
            <Loader2 size={19} className="animate-spin text-[#d71920]" /> Loading enquiries…
          </div>
        ) : enquiries.length === 0 ? (
          <div className="flex min-h-56 flex-col items-center justify-center px-5 py-8 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f1f1f3] text-[#d71920]">
              <MessageSquare size={26} />
            </span>
            <h2 className="mt-4 text-base font-bold text-[#17171a]">No enquiries yet</h2>
            <p className="mt-1 max-w-sm text-sm leading-6 text-[#62666f]">
              Messages submitted using the contact form will appear here.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-[#ededf0]">
            {enquiries.map((enquiry) => (
              <li key={enquiry._id} className="p-4 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="break-words text-base font-bold text-[#17171a]">{enquiry.name}</h2>
                    <p className="mt-0.5 break-words text-sm text-[#62666f]">{enquiry.interest}</p>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
                      statusStyles[enquiry.status] ?? statusStyles.New
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                    {enquiry.status}
                  </span>
                </div>
                <p className="mt-3 whitespace-pre-wrap break-words rounded-lg bg-[#f5f5f6] p-3 text-sm leading-6 text-[#34363c]">
                  {enquiry.message}
                </p>
                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs text-[#6b6f78]">
                  <a
                    href={`tel:${enquiry.phone}`}
                    className="group inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#e4e4e7] px-3.5 text-sm font-semibold text-[#17171a] transition hover:border-[#d71920] hover:bg-[#d71920] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d71920]"
                  >
                    <Phone size={14} className="text-[#d71920] group-hover:text-white" /> {enquiry.phone}
                  </a>
                  <time dateTime={enquiry.createdAt}>
                    {new Date(enquiry.createdAt).toLocaleString("en-IN")}
                  </time>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default Enquiries;