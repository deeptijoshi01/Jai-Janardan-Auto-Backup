import { adminFetch } from "./adminAuth";
import { API_BASE_URL } from "../config/api";

export interface BusinessProfileSettings {
  businessName: string;
  logoUrl: string;
  contactNumber: string;
  email: string;
  address: string;
}

export interface NotificationSettings {
  customerEnquiries: boolean;
  sellRequests: boolean;
  vehicleUpdates: boolean;
}

export interface InventoryPreferences {
  defaultLocation: string;
  defaultFuelType: string;
  defaultTransmission: string;
  defaultStatus: "Available" | "Reserved" | "Sold";
  defaultBestSeller: boolean;
}

export interface ContactLinks {
  whatsappNumber: string;
  facebookUrl: string;
  instagramUrl: string;
  googleMapsUrl: string;
}

export interface BusinessSettings {
  businessProfile: BusinessProfileSettings;
  notifications: NotificationSettings;
  inventoryPreferences: InventoryPreferences;
  contactLinks: ContactLinks;
}

export type BusinessSettingsSection = keyof BusinessSettings;

export const DEFAULT_BUSINESS_SETTINGS: BusinessSettings = {
  businessProfile: {
    businessName: "Jai Janardan Auto",
    logoUrl: "",
    contactNumber: "",
    email: "",
    address: "",
  },
  notifications: {
    customerEnquiries: true,
    sellRequests: true,
    vehicleUpdates: true,
  },
  inventoryPreferences: {
    defaultLocation: "",
    defaultFuelType: "Diesel",
    defaultTransmission: "Manual",
    defaultStatus: "Available",
    defaultBestSeller: false,
  },
  contactLinks: {
    whatsappNumber: "",
    facebookUrl: "",
    instagramUrl: "",
    googleMapsUrl: "",
  },
};

interface SettingsResponse {
  success?: boolean;
  message?: string;
  settings?: BusinessSettings;
}

async function readSettingsResponse(response: Response) {
  return (await response.json().catch(() => null)) as SettingsResponse | null;
}

export async function fetchBusinessSettings(): Promise<BusinessSettings> {
  const response = await adminFetch(`${API_BASE_URL}/settings`, {
    cache: "no-store",
  });
  const data = await readSettingsResponse(response);
  if (!response.ok || !data?.success || !data.settings) {
    throw new Error(data?.message || "Unable to load business settings.");
  }
  return data.settings;
}

export async function saveBusinessSettingsSection<
  TSection extends BusinessSettingsSection,
>(
  section: TSection,
  value: BusinessSettings[TSection]
): Promise<BusinessSettings> {
  const response = await adminFetch(`${API_BASE_URL}/settings`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ [section]: value }),
  });
  const data = await readSettingsResponse(response);
  if (!response.ok || !data?.success || !data.settings) {
    throw new Error(data?.message || "Unable to save settings.");
  }
  return data.settings;
}
