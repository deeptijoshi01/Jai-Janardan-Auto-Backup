import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ClipboardList,
  Eye,
  Loader2,
  MapPin,
  Phone,
  Plus,
  RefreshCw,
  Tag,
  X,
} from "lucide-react";
import { adminFetch } from "../services/adminAuth";
import { fetchBrands } from "../services/categoryBrandApi";
import { API_BASE_URL } from "../config/api";
import { optimizeCloudinaryImageUrl } from "../utils/optimizeImageUrl";

/* Palette (from logo): red #d71920 · red dark #b01017 · black #15171c · white · grey #f4f5f7 */

const API_URL = `${API_BASE_URL}/sell-requests`;
const MAX_IMAGES = 8;
const MAX_IMAGE_SIZE = 10 * 1024 * 1024;
type RequestStatus = "pending" | "under_review" | "approved_manual" | "listing" | "listed" | "rejected";

interface SellImage {
  url: string;
  publicId: string;
}

interface SellRequest {
  _id: string;
  ownerName: string;
  phone: string;
  email: string;
  ownerLocation: string;
  additionalMessage: string;
  category: "commercial" | "car";
  brand: string;
  model: string;
  year: number;
  kilometers: number;
  fuelType: string;
  transmission: string;
  expectedPrice: number;
  location: string;
  description: string;
  images: SellImage[];
  status: RequestStatus;
  vehicleId?: string | null;
  rejectionReason?: string;
  createdAt: string;
}

interface SellRequestResponse {
  success: boolean;
  message?: string;
  requests?: SellRequest[];
  request?: SellRequest;
}

interface EditableImage extends SellImage {
  file?: File;
  preview?: string;
}

const fontCss = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap');
.jj-head { font-family: 'Archivo', 'Inter', system-ui, sans-serif; }
.jj-page { font-family: 'Inter', system-ui, sans-serif; }
`;

const card =
  "rounded-2xl border border-black/10 bg-white shadow-[0_1px_2px_rgba(21,23,28,0.04),0_14px_34px_-22px_rgba(21,23,28,0.25)]";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d71920]";

const money = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const statusLabel: Record<RequestStatus, string> = {
  pending: "Pending",
  under_review: "Under review",
  approved_manual: "Approved / Ready to list",
  listing: "Listing in progress",
  listed: "Listed",
  rejected: "Rejected",
};

const statusStyle: Record<RequestStatus, string> = {
  pending: "bg-amber-50 text-amber-800",
  under_review: "bg-sky-50 text-sky-800",
  approved_manual: "bg-violet-50 text-violet-800",
  listing: "bg-sky-50 text-sky-800",
  listed: "bg-emerald-50 text-emerald-800",
  rejected: "bg-[#d71920]/10 text-[#d71920]",
};

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));

export default function AdminSellRequests() {
  const [requests, setRequests] = useState<SellRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<SellRequest | null>(null);
  const [listingRequest, setListingRequest] = useState<SellRequest | null>(null);
  const deletingRequestIds = useRef(new Set<string>());

  const loadRequests = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await adminFetch(API_URL);
      const data = (await response.json().catch(() => null)) as SellRequestResponse | null;
      if (!response.ok || !data?.success || !Array.isArray(data.requests)) {
        throw new Error(data?.message || "Unable to load sell requests.");
      }
      setRequests(data.requests);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Unable to load sell requests.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(loadRequests);
  }, [loadRequests]);

  const counts = useMemo(
    () => ({
      all: requests.length,
      pending: requests.filter((item) => ["pending", "under_review", "listing"].includes(item.status)).length,
      approved_manual: requests.filter((item) => item.status === "approved_manual").length,
      listed: requests.filter((item) => item.status === "listed").length,
      rejected: requests.filter((item) => item.status === "rejected").length,
    }),
    [requests]
  );

  const visibleRequests = useMemo(() => {
    if (filter === "all") return requests;
    if (filter === "pending") {
      return requests.filter((item) => ["pending", "under_review", "listing"].includes(item.status));
    }
    return requests.filter((item) => item.status === filter);
  }, [filter, requests]);

  const openDetails = async (item: SellRequest) => {
    setError("");
    try {
      const response = await adminFetch(`${API_URL}/${item._id}`);
      const data = (await response.json().catch(() => null)) as SellRequestResponse | null;
      if (!response.ok || !data?.success || !data.request) {
        throw new Error(data?.message || "Unable to load request details.");
      }
      setSelected(data.request);
    } catch (detailError) {
      setError(detailError instanceof Error ? detailError.message : "Unable to load request details.");
    }
  };

  const deleteRequest = async (request: SellRequest) => {
    if (deletingRequestIds.current.has(request._id)) return;
    if (!window.confirm("Delete this sell request permanently? This cannot be undone.")) {
      return;
    }

    deletingRequestIds.current.add(request._id);
    setDeletingId(request._id);
    setError("");
    setNotice("");

    try {
      const response = await adminFetch(`${API_URL}/${request._id}`, {
        method: "DELETE",
      });
      const data = (await response.json().catch(() => null)) as SellRequestResponse | null;

      if (!response.ok || !data?.success) {
        throw new Error(data?.message || "Unable to delete this sell request.");
      }

      setRequests((current) => current.filter((item) => item._id !== request._id));
      setSelected((current) => (current?._id === request._id ? null : current));
      setNotice(data.message || "Sell request deleted successfully.");
    } catch (deleteError) {
      setError(
        deleteError instanceof Error ? deleteError.message : "Unable to delete this sell request."
      );
    } finally {
      deletingRequestIds.current.delete(request._id);
      setDeletingId((current) => (current === request._id ? null : current));
    }
  };

  const action = async (
    request: SellRequest,
    path: string,
    body: Record<string, unknown>,
    fallback: string,
    confirmation?: string
  ) => {
    if (confirmation && !window.confirm(confirmation)) return;
    setBusy(request._id);
    setError("");
    setNotice("");
    try {
      const response = await adminFetch(`${API_URL}/${request._id}/${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await response.json().catch(() => null)) as SellRequestResponse | null;
      if (!response.ok || !data?.success) {
        throw new Error(data?.message || fallback);
      }
      setNotice(data.message || fallback);
      setSelected(null);
      await loadRequests();
    } catch (actionError) {
      setError(actionError instanceof Error ? actionError.message : fallback);
    } finally {
      setBusy("");
    }
  };

  const reject = (request: SellRequest) => {
    if (!window.confirm("Reject this sell request? It will not be listed publicly.")) return;
    const reason = window.prompt("Optional rejection reason:", "") || "";
    void action(request, "reject", { reason }, "Sell request rejected.");
  };

  const tabs = [
    ["all", "All"],
    ["pending", "Pending"],
    ["approved_manual", "Approved / Ready to List"],
    ["listed", "Listed"],
    ["rejected", "Rejected"],
  ];

  return (
    <div className="jj-page mx-auto max-w-7xl space-y-5">
      <style>{fontCss}</style>

      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="h-1 w-6 -skew-x-[28deg] bg-[#d71920]" />
            <p className="text-sm font-semibold text-[#d71920]">Owner submissions</p>
          </div>
          <h1 className="jj-head mt-1.5 text-[1.75rem] font-extrabold leading-tight tracking-tight text-[#15171c] sm:text-4xl">Sell Requests</h1>
          <p className="mt-2 text-sm leading-6 text-[#15171c]/60">Review owner submissions before creating public vehicle listings.</p>
        </div>
        <button type="button" onClick={() => void loadRequests()} disabled={loading} className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-black/15 bg-white px-4 text-sm font-semibold text-[#15171c]/80 transition hover:border-[#d71920] hover:text-[#d71920] disabled:opacity-60 sm:w-auto ${focusRing}`}>
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} /> Refresh
        </button>
      </header>

      {error && <div role="alert" className="flex items-start gap-3 rounded-2xl border border-[#d71920]/25 bg-[#d71920]/[0.06] p-4 text-sm text-[#a30f16]"><AlertCircle size={19} className="mt-0.5 shrink-0 text-[#d71920]" />{error}</div>}
      {notice && <div role="status" className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"><CheckCircle2 size={19} className="mt-0.5 shrink-0" />{notice}</div>}

      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {tabs.map(([value, label]) => (
          <button key={value} type="button" onClick={() => setFilter(value)} className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition ${focusRing} ${filter === value ? "bg-[#d71920] text-white shadow-md shadow-[#d71920]/25" : "border border-black/15 bg-white text-[#15171c]/70 hover:border-[#d71920] hover:text-[#d71920]"}`}>
            {label} <span className="ml-1 opacity-70">{counts[value as keyof typeof counts]}</span>
          </button>
        ))}
      </div>

      <section className={`${card} overflow-hidden`}>
        {loading ? (
          <div className="space-y-3 p-5">{[1, 2, 3].map((item) => <div key={item} className="h-24 animate-pulse rounded-xl bg-[#eceef1]" />)}</div>
        ) : visibleRequests.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#d71920]/10 text-[#d71920]">
              <ClipboardList size={30} />
            </div>
            <h2 className="jj-head mt-4 text-xl font-bold text-[#15171c]">No requests here</h2>
            <p className="mt-2 text-sm text-[#15171c]/55">New owner submissions will appear in this list.</p>
          </div>
        ) : (
          <ul className="divide-y divide-black/[0.06]">
            {visibleRequests.map((request) => (
              <li key={request._id} className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div className="flex min-w-0 items-center gap-4">
                  <div className="hidden h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-[#eceef1] sm:block">
                    {request.images[0] && <img src={optimizeCloudinaryImageUrl(request.images[0].url, 320)} alt="" width={320} height={240} loading="lazy" decoding="async" className="h-full w-full object-cover" />}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="truncate text-base font-bold text-[#15171c] sm:text-lg">{request.year} {request.brand} {request.model}</h2>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyle[request.status]}`}>{statusLabel[request.status]}</span>
                    </div>
                    <p className="mt-1 text-sm text-[#15171c]/65">{request.category === "commercial" ? "Commercial Vehicles" : "Cars"} · {request.kilometers.toLocaleString("en-IN")} km · <span className="font-semibold text-[#d71920]">{money(request.expectedPrice)}</span></p>
                    <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#15171c]/50"><span className="inline-flex items-center gap-1"><MapPin size={13} />{request.location}</span><span>{request.ownerName}</span><span>{request.phone}</span><span>{formatDate(request.createdAt)}</span></p>
                  </div>
                </div>
                <div className="grid shrink-0 grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                  <button type="button" onClick={() => void openDetails(request)} className={`inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-black/15 bg-white px-3.5 text-sm font-semibold text-[#15171c]/80 transition hover:border-[#d71920] hover:text-[#d71920] sm:h-10 ${focusRing}`}><Eye size={16} /> View Details</button>
                  <button type="button" disabled={deletingId === request._id || busy === request._id} onClick={() => void deleteRequest(request)} className={`inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#d71920]/25 bg-[#d71920]/[0.06] px-3.5 text-sm font-semibold text-[#d71920] transition hover:bg-[#d71920] hover:text-white disabled:cursor-not-allowed disabled:opacity-60 sm:h-10 ${focusRing}`}>
                    {deletingId === request._id ? <Loader2 size={15} className="animate-spin" /> : <X size={15} />}
                    Delete
                  </button>
                  {request.status === "approved_manual" && <button type="button" onClick={() => setListingRequest(request)} className={`col-span-2 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#d71920] px-3.5 text-sm font-semibold text-white shadow-md shadow-[#d71920]/25 transition hover:bg-[#b01017] sm:col-auto sm:h-10 ${focusRing}`}><Tag size={15} /> List Vehicle</button>}
                  {["pending", "under_review"].includes(request.status) && busy !== request._id && (
                    <button type="button" onClick={() => void action(request, "approve-and-list", {}, "Vehicle approved and listed successfully.", "Approve and immediately list this vehicle?")} className="hidden h-10 items-center gap-2 rounded-lg bg-emerald-700 px-3.5 text-sm font-semibold text-white hover:bg-emerald-800 lg:inline-flex"><Check size={15} /> Approve & List</button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {selected && (
        <RequestDetails
          request={selected}
          busy={busy === selected._id}
          deleting={deletingId === selected._id}
          onClose={() => setSelected(null)}
          onDelete={() => void deleteRequest(selected)}
          onDirect={() => void action(selected, "approve-and-list", {}, "Vehicle approved and listed successfully.", "Are you sure you want to approve and immediately list this vehicle?")}
          onManual={() => void action(selected, "approve-manual", {}, "Vehicle approved and ready for manual listing.")}
          onReject={() => reject(selected)}
          onList={() => setListingRequest(selected)}
        />
      )}
      {listingRequest && (
        <ListingDialog
          request={listingRequest}
          onClose={() => setListingRequest(null)}
          onPublished={async (message) => {
            setListingRequest(null);
            setNotice(message);
            await loadRequests();
          }}
        />
      )}
    </div>
  );
}

function RequestDetails({
  request,
  busy,
  deleting,
  onClose,
  onDelete,
  onDirect,
  onManual,
  onReject,
  onList,
}: {
  request: SellRequest;
  busy: boolean;
  deleting: boolean;
  onClose: () => void;
  onDelete: () => void;
  onDirect: () => void;
  onManual: () => void;
  onReject: () => void;
  onList: () => void;
}) {
  return (
    <div role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }} className="fixed inset-0 z-[70] flex items-end justify-center bg-[#15171c]/60 p-0 backdrop-blur-sm sm:items-center sm:p-5">
      <section role="dialog" aria-modal="true" aria-labelledby="sell-request-title" className="jj-page max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-1 w-6 -skew-x-[28deg] bg-[#d71920]" />
              <p className="text-sm font-semibold text-[#d71920]">Sell request review</p>
            </div>
            <h2 id="sell-request-title" className="jj-head mt-1.5 text-xl font-extrabold tracking-tight text-[#15171c] sm:text-2xl">{request.year} {request.brand} {request.model}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close details" className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/15 bg-white text-[#15171c]/70 transition hover:border-[#d71920] hover:text-[#d71920] ${focusRing}`}><X size={19} /></button>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2"><span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle[request.status]}`}>{statusLabel[request.status]}</span><span className="text-sm text-[#15171c]/55">Submitted {formatDate(request.createdAt)}</span></div>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {[
            ["Category", request.category === "commercial" ? "Commercial Vehicles" : "Cars"],
            ["Brand / model", `${request.brand} ${request.model}`],
            ["Year", String(request.year)],
            ["Kilometers", `${request.kilometers.toLocaleString("en-IN")} km`],
            ["Fuel / transmission", `${request.fuelType} · ${request.transmission}`],
            ["Expected price", money(request.expectedPrice)],
            ["Location", request.location],
          ].map(([label, value]) => <div key={label} className="rounded-xl border border-black/10 bg-[#f4f5f7] p-3"><p className="text-xs text-[#15171c]/55">{label}</p><p className="mt-1 text-sm font-semibold text-[#15171c]">{value}</p></div>)}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-black/10 bg-white p-4"><h3 className="jj-head font-bold text-[#15171c]">Owner</h3><p className="mt-2 text-sm">{request.ownerName}</p><a href={`tel:${request.phone}`} className="mt-1 inline-flex min-h-[32px] items-center gap-2 text-sm font-semibold text-[#d71920]"><Phone size={14} />{request.phone}</a>{request.email && <p className="mt-1 text-sm">{request.email}</p>}{request.ownerLocation && <p className="mt-1 text-sm text-[#15171c]/55">{request.ownerLocation}</p>}</div>
          <div className="rounded-xl border border-black/10 bg-white p-4"><h3 className="jj-head font-bold text-[#15171c]">Description</h3><p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#15171c]/70">{request.description || "No description provided."}</p>{request.additionalMessage && <p className="mt-3 border-t border-black/10 pt-3 text-sm italic text-[#15171c]/70">“{request.additionalMessage}”</p>}</div>
        </div>
        <div className="mt-4 rounded-xl border border-black/10 bg-white p-4">
          <h3 className="jj-head font-bold text-[#15171c]">Vehicle images ({request.images.length})</h3>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">{request.images.map((image) => <a key={image.publicId} href={image.url} target="_blank" rel="noreferrer"><img src={optimizeCloudinaryImageUrl(image.url, 480)} alt={`${request.brand} ${request.model}`} width={480} height={360} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-lg object-cover" /></a>)}</div>
        </div>
        {request.rejectionReason && <p className="mt-4 rounded-xl bg-[#d71920]/[0.07] p-4 text-sm text-[#a30f16]">Rejection reason: {request.rejectionReason}</p>}
        {request.status === "listed" && request.vehicleId && <p className="mt-4 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">Published vehicle ID: {request.vehicleId}</p>}
        <div className="mt-5 flex flex-col-reverse gap-2 border-t border-black/10 pt-5 sm:flex-row sm:justify-end">
          <button type="button" onClick={onClose} className="h-12 rounded-xl border border-black/15 bg-white px-4 text-sm font-semibold text-[#15171c]/80 transition hover:bg-[#f4f5f7] sm:h-11">Close</button>
          <button type="button" disabled={busy || deleting} onClick={onDelete} className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#d71920]/25 bg-[#d71920]/[0.06] px-4 text-sm font-semibold text-[#d71920] transition hover:bg-[#d71920] hover:text-white disabled:cursor-not-allowed disabled:opacity-60 sm:h-11">
            {deleting ? <Loader2 size={16} className="animate-spin" /> : <X size={16} />}
            Delete request
          </button>
          {request.status === "approved_manual" && <button type="button" onClick={onList} className="h-12 rounded-xl bg-[#d71920] px-4 text-sm font-semibold text-white shadow-md shadow-[#d71920]/25 transition hover:bg-[#b01017] sm:h-11">List Vehicle</button>}
          {["pending", "under_review"].includes(request.status) && <>
            <button type="button" disabled={busy} onClick={onReject} className="h-12 rounded-xl border border-[#d71920]/40 bg-white px-4 text-sm font-semibold text-[#d71920] transition hover:bg-[#d71920]/[0.06] disabled:opacity-60 sm:h-11">Reject</button>
            <button type="button" disabled={busy} onClick={onManual} className="h-12 rounded-xl border border-black/20 bg-[#f4f5f7] px-4 text-sm font-semibold text-[#15171c] transition hover:border-[#15171c] disabled:opacity-60 sm:h-11">Approve — List Manually</button>
            <button type="button" disabled={busy} onClick={onDirect} className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:opacity-60 sm:h-11">{busy ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}Approve & List Directly</button>
          </>}
        </div>
      </section>
    </div>
  );
}

function ListingDialog({
  request,
  onClose,
  onPublished,
}: {
  request: SellRequest;
  onClose: () => void;
  onPublished: (message: string) => Promise<void>;
}) {
  const [title, setTitle] = useState(`${request.year} ${request.brand} ${request.model}`);
  const [brand, setBrand] = useState(request.brand);
  const [model, setModel] = useState(request.model);
  const [year, setYear] = useState(String(request.year));
  const [kilometers, setKilometers] = useState(String(request.kilometers));
  const [price, setPrice] = useState(String(request.expectedPrice));
  const [location, setLocation] = useState(request.location);
  const [description, setDescription] = useState(request.description);
  const [fuelType, setFuelType] = useState(request.fuelType);
  const [transmission, setTransmission] = useState(request.transmission);
  const [status, setStatus] = useState("Available");
  const [isBestSeller, setIsBestSeller] = useState(false);
  const [brands, setBrands] = useState<string[]>([]);
  const [images, setImages] = useState<EditableImage[]>(request.images);
  const imagesRef = useRef(images);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetchBrands(request.category)
      .then((items) => {
        if (active) setBrands(items.filter((item) => item.isActive).map((item) => item.name));
      })
      .catch((loadError: unknown) => {
        if (active) setError(loadError instanceof Error ? loadError.message : "Unable to load brands.");
      });
    return () => { active = false; };
  }, [request.category]);

  useEffect(() => {
    imagesRef.current = images;
  }, [images]);

  useEffect(() => () => {
    imagesRef.current.forEach((image) => {
      if (image.preview) URL.revokeObjectURL(image.preview);
    });
  }, []);

  const addImages = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    event.target.value = "";
    if (images.length + files.length > MAX_IMAGES) {
      setError(`A listing can contain up to ${MAX_IMAGES} images.`);
      return;
    }
    if (files.some((file) => !file.type.startsWith("image/") || file.size > MAX_IMAGE_SIZE)) {
      setError("Choose image files up to 10 MB each.");
      return;
    }
    setError("");
    setImages((current) => [
      ...current,
      ...files.map((file) => ({
        file,
        preview: URL.createObjectURL(file),
        url: "",
        publicId: "",
      })),
    ]);
  };

  const removeImage = (index: number) => {
    setImages((current) => current.filter((_, imageIndex) => imageIndex !== index));
  };

  const publish = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!model.trim() || !location.trim() || !Number.isFinite(Number(year)) || !Number.isFinite(Number(kilometers)) || Number(kilometers) < 0 || !Number.isFinite(Number(price)) || Number(price) <= 0 || images.length === 0) {
      setError("Check required listing details and retain at least one image.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const addedFiles = images.filter((image) => image.file);
      let uploaded: SellImage[] = [];
      if (addedFiles.length) {
        const formData = new FormData();
        addedFiles.forEach((image) => formData.append("images", image.file as File));
        const uploadResponse = await adminFetch(`${API_BASE_URL}/admin/upload-multiple`, { method: "POST", body: formData });
        const uploadData = (await uploadResponse.json().catch(() => null)) as { success?: boolean; message?: string; images?: SellImage[] } | null;
        if (!uploadResponse.ok || !uploadData?.success || !Array.isArray(uploadData.images) || uploadData.images.length !== addedFiles.length) {
          throw new Error(uploadData?.message || "Unable to upload listing images.");
        }
        uploaded = uploadData.images;
      }
      let uploadedIndex = 0;
      const finalImages = images.map((image) => image.file ? uploaded[uploadedIndex++] : { url: image.url, publicId: image.publicId });
      const response = await adminFetch(`${API_URL}/${request._id}/list`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          listing: {
            title: title.trim(),
            brand,
            model: model.trim(),
            year: Number(year),
            kilometers: Number(kilometers),
            price: Number(price),
            location: location.trim(),
            description: description.trim(),
            fuelType,
            transmission,
            images: finalImages,
            status,
            isBestSeller,
          },
        }),
      });
      const data = (await response.json().catch(() => null)) as { success?: boolean; message?: string } | null;
      if (!response.ok || !data?.success) throw new Error(data?.message || "Unable to publish vehicle.");
      await onPublished(data.message || "Vehicle listed successfully.");
    } catch (publishError) {
      setError(publishError instanceof Error ? publishError.message : "Unable to publish vehicle.");
    } finally {
      setSaving(false);
    }
  };

  const input = "mt-1 h-12 w-full rounded-xl border border-black/15 bg-[#f4f5f7] px-3 text-base font-normal text-[#15171c] outline-none transition focus:border-[#d71920] focus:bg-white focus:ring-4 focus:ring-[#d71920]/10 sm:h-11 sm:text-sm";

  return (
    <div role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) onClose(); }} className="fixed inset-0 z-[80] flex items-end justify-center bg-[#15171c]/60 p-0 backdrop-blur-sm sm:items-center sm:p-5">
      <form onSubmit={publish} className="jj-page max-h-[94dvh] w-full max-w-4xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-1 w-6 -skew-x-[28deg] bg-[#d71920]" />
              <p className="text-sm font-semibold text-[#d71920]">Approved / Ready to List</p>
            </div>
            <h2 className="jj-head mt-1.5 text-xl font-extrabold tracking-tight text-[#15171c] sm:text-2xl">Review listing details</h2>
            <p className="mt-1 text-sm text-[#15171c]/60">All request details are pre-filled; make any final edits before publishing.</p>
          </div>
          <button type="button" disabled={saving} onClick={onClose} aria-label="Close listing form" className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/15 bg-white text-[#15171c]/70 transition hover:border-[#d71920] hover:text-[#d71920] ${focusRing}`}><X size={19} /></button>
        </div>
        {error && <p role="alert" className="mt-4 rounded-xl border border-[#d71920]/25 bg-[#d71920]/[0.06] p-3 text-sm text-[#a30f16]">{error}</p>}
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <label className="text-sm font-semibold text-[#15171c]">Listing title<input className={input} value={title} onChange={(event) => setTitle(event.target.value)} required /></label>
          <label className="text-sm font-semibold text-[#15171c]">Brand<select className={input} value={brand} onChange={(event) => setBrand(event.target.value)}>{brands.map((name) => <option key={name}>{name}</option>)}</select></label>
          <label className="text-sm font-semibold text-[#15171c]">Model<input className={input} value={model} onChange={(event) => setModel(event.target.value)} required /></label>
          <label className="text-sm font-semibold text-[#15171c]">Year<input className={input} type="number" min="1950" max={new Date().getFullYear() + 1} value={year} onChange={(event) => setYear(event.target.value)} required /></label>
          <label className="text-sm font-semibold text-[#15171c]">Kilometers<input className={input} type="number" min="0" value={kilometers} onChange={(event) => setKilometers(event.target.value)} required /></label>
          <label className="text-sm font-semibold text-[#15171c]">Price (₹)<input className={input} type="number" min="1" value={price} onChange={(event) => setPrice(event.target.value)} required /></label>
          <label className="text-sm font-semibold text-[#15171c]">Fuel<select className={input} value={fuelType} onChange={(event) => setFuelType(event.target.value)}>{["Diesel", "Petrol", "CNG", "Electric", "Other"].map((value) => <option key={value}>{value}</option>)}</select></label>
          <label className="text-sm font-semibold text-[#15171c]">Transmission<select className={input} value={transmission} onChange={(event) => setTransmission(event.target.value)}>{["Manual", "Automatic", "Other"].map((value) => <option key={value}>{value}</option>)}</select></label>
          <label className="text-sm font-semibold text-[#15171c]">Vehicle status<select className={input} value={status} onChange={(event) => setStatus(event.target.value)}>{["Available", "Reserved", "Sold"].map((value) => <option key={value}>{value}</option>)}</select></label>
          <label className="text-sm font-semibold text-[#15171c] sm:col-span-2 lg:col-span-3">Location<input className={input} value={location} onChange={(event) => setLocation(event.target.value)} required /></label>
          <label className="text-sm font-semibold text-[#15171c] sm:col-span-2 lg:col-span-3">Description<textarea rows={3} className="mt-1 w-full rounded-xl border border-black/15 bg-[#f4f5f7] px-3 py-3 text-base font-normal text-[#15171c] outline-none transition focus:border-[#d71920] focus:bg-white focus:ring-4 focus:ring-[#d71920]/10 sm:text-sm" value={description} onChange={(event) => setDescription(event.target.value)} /></label>
        </div>
        <div className="mt-5 rounded-2xl border border-black/10 bg-[#f4f5f7] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="jj-head font-bold text-[#15171c]">Listing images</h3><p className="text-xs text-[#15171c]/55">{images.length} of {MAX_IMAGES}; uploaded source images are reused.</p></div><label className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg border border-[#d71920]/40 bg-white px-3 text-sm font-semibold text-[#d71920] transition hover:bg-[#d71920]/[0.05] sm:h-10"><Plus size={16} /> Add images<input type="file" accept="image/*" multiple onChange={addImages} className="sr-only" /></label></div>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">{images.map((image, index) => <div key={`${image.publicId || image.file?.name}-${index}`} className="relative"><img src={optimizeCloudinaryImageUrl(image.preview || image.url, 480)} alt={`Listing vehicle ${index + 1}`} width={480} height={360} decoding="async" className="aspect-[4/3] w-full rounded-lg object-cover" /><button type="button" onClick={() => removeImage(index)} aria-label={`Remove image ${index + 1}`} className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-[#d71920]"><X size={15} /></button></div>)}</div>
        </div>
        <label className="mt-4 flex min-h-11 items-center gap-2.5 text-sm font-semibold text-[#15171c]"><input type="checkbox" checked={isBestSeller} onChange={(event) => setIsBestSeller(event.target.checked)} className="h-5 w-5 accent-[#d71920]" /> Mark as Best Seller</label>
        <div className="mt-5 flex flex-col-reverse gap-2 border-t border-black/10 pt-5 sm:flex-row sm:justify-end">
          <button type="button" disabled={saving} onClick={onClose} className="h-12 rounded-xl border border-black/15 bg-white px-5 text-sm font-semibold text-[#15171c]/80 transition hover:bg-[#f4f5f7] disabled:opacity-60 sm:h-11">Cancel</button>
          <button type="submit" disabled={saving} className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#d71920] px-5 text-sm font-semibold text-white shadow-md shadow-[#d71920]/25 transition hover:bg-[#b01017] disabled:opacity-60 sm:h-11">{saving ? <Loader2 size={17} className="animate-spin" /> : <Check size={17} />}Publish Vehicle</button>
        </div>
      </form>
    </div>
  );
}