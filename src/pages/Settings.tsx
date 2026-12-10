import { useCallback, useEffect, useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import {
  BellRing,
  Building2,
  Check,
  ImagePlus,
  Loader2,
  LogOut,
  LockKeyhole,
  MapPin,
  Moon,
  Save,
  Settings2,
  Sun,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAdminTheme } from "../admin/AdminThemeContext";
import { BACKEND_ORIGIN } from "../config/api";
import {
  changeAdminPassword,
  adminFetch,
  logoutAdmin,
} from "../services/adminAuth";
import {
  DEFAULT_BUSINESS_SETTINGS,
  fetchBusinessSettings,
  saveBusinessSettingsSection,
} from "../services/businessSettings";
import type {
  BusinessSettings,
  BusinessSettingsSection,
  InventoryPreferences,
} from "../services/businessSettings";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9][0-9\s()-]{6,22}$/;

function isValidHttpsUrl(value: string) {
  if (!value.trim()) return true;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

function SettingsCard({
  id,
  title,
  description,
  icon: Icon,
  children,
}: {
  id: string;
  title: string;
  description: string;
  icon: typeof Building2;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="admin-settings-card scroll-mt-24 overflow-hidden rounded-2xl border shadow-sm"
    >
      <div className="flex items-start gap-3 border-b p-5 sm:p-6">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#d71920]/10 text-[#d71920]">
          <Icon size={19} />
        </span>
        <div>
          <h2 className="text-base font-bold">{title}</h2>
          <p className="admin-settings-muted mt-1 text-sm leading-5">
            {description}
          </p>
        </div>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </section>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block min-w-0">
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      {children}
      {hint && <span className="admin-settings-muted mt-1.5 block text-xs">{hint}</span>}
    </label>
  );
}

function SaveButton({
  saving,
  saved,
}: {
  saving: boolean;
  saved: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={saving}
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#d71920] px-4 text-sm font-semibold text-white transition hover:bg-[#b01017] disabled:cursor-wait disabled:opacity-60"
    >
      {saving ? <Loader2 size={16} className="animate-spin" /> : saved ? <Check size={16} /> : <Save size={16} />}
      {saving ? "Saving…" : saved ? "Saved" : "Save changes"}
    </button>
  );
}

function SectionMessage({
  message,
  error = false,
}: {
  message: string;
  error?: boolean;
}) {
  return (
    <p
      role={error ? "alert" : "status"}
      className={`text-sm ${error ? "text-red-700 dark:text-red-300" : "text-emerald-700 dark:text-emerald-300"}`}
    >
      {message}
    </p>
  );
}

const SettingsPage = () => {
  const { theme, setTheme } = useAdminTheme();
  const navigate = useNavigate();
  const [settings, setSettings] = useState<BusinessSettings>(DEFAULT_BUSINESS_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [savingSection, setSavingSection] = useState<BusinessSettingsSection | null>(null);
  const [savedSection, setSavedSection] = useState<BusinessSettingsSection | null>(null);
  const [sectionError, setSectionError] = useState<{
    section: BusinessSettingsSection;
    message: string;
  } | null>(null);
  const [logoUploading, setLogoUploading] = useState(false);
  const [logoError, setLogoError] = useState("");
  const [password, setPassword] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  const loadSettings = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    try {
      setSettings(await fetchBusinessSettings());
    } catch (error) {
      console.error("Settings page load error:", error);
      setLoadError(
        error instanceof Error ? error.message : "Unable to load settings."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(loadSettings);
  }, [loadSettings]);

  const saveSection = async (
    event: FormEvent<HTMLFormElement>,
    section: BusinessSettingsSection
  ) => {
    event.preventDefault();
    setSectionError(null);
    setSavedSection(null);

    if (section === "businessProfile") {
      const { businessName, contactNumber, email } = settings.businessProfile;
      if (!businessName.trim()) {
        setSectionError({ section, message: "Business name is required." });
        return;
      }
      if (contactNumber && !phonePattern.test(contactNumber.trim())) {
        setSectionError({ section, message: "Enter a valid contact number." });
        return;
      }
      if (email && !emailPattern.test(email.trim())) {
        setSectionError({ section, message: "Enter a valid email address." });
        return;
      }
    }
    if (section === "contactLinks") {
      const { whatsappNumber, facebookUrl, instagramUrl, googleMapsUrl } =
        settings.contactLinks;
      if (whatsappNumber && !phonePattern.test(whatsappNumber.trim())) {
        setSectionError({ section, message: "Enter a valid WhatsApp number." });
        return;
      }
      if (![facebookUrl, instagramUrl, googleMapsUrl].every(isValidHttpsUrl)) {
        setSectionError({
          section,
          message: "Social and map links must be valid HTTPS URLs.",
        });
        return;
      }
    }

    setSavingSection(section);
    try {
      const updated = await saveBusinessSettingsSection(section, settings[section]);
      setSettings(updated);
      setSavedSection(section);
    } catch (error) {
      console.error(`Save ${section} settings error:`, error);
      setSectionError({
        section,
        message: error instanceof Error ? error.message : "Unable to save settings.",
      });
    } finally {
      setSavingSection(null);
    }
  };

  const uploadLogo = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    setLogoError("");
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setLogoError("Choose a PNG, JPEG or WebP logo image.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setLogoError("The logo image must be 5 MB or smaller.");
      return;
    }

    setLogoUploading(true);
    try {
      const formData = new FormData();
      formData.append("images", file);
      const response = await adminFetch(`${BACKEND_ORIGIN}/api/admin/upload-multiple`, {
        method: "POST",
        body: formData,
      });
      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
        images?: { url: string; publicId: string }[];
      } | null;
      const image = data?.images?.[0];
      if (!response.ok || !data?.success || !image?.url) {
        throw new Error(data?.message || "Unable to upload the logo.");
      }
      setSettings((current) => ({
        ...current,
        businessProfile: { ...current.businessProfile, logoUrl: image.url },
      }));
    } catch (error) {
      console.error("Business logo upload error:", error);
      setLogoError(error instanceof Error ? error.message : "Unable to upload the logo.");
    } finally {
      setLogoUploading(false);
    }
  };

  const changePassword = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPasswordError("");
    if (password.newPassword.length < 12) {
      setPasswordError("Use a new password with at least 12 characters.");
      return;
    }
    if (new TextEncoder().encode(password.newPassword).length > 72) {
      setPasswordError("The new password must be no more than 72 UTF-8 bytes.");
      return;
    }
    if (password.newPassword !== password.confirmPassword) {
      setPasswordError("The new password and confirmation do not match.");
      return;
    }

    setPasswordSaving(true);
    try {
      await changeAdminPassword(
        password.currentPassword,
        password.newPassword,
        password.confirmPassword
      );
      setPassword({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      navigate("/admin/login", {
        replace: true,
        state: { passwordChanged: true },
      });
    } catch (error) {
      console.error("Change admin password error:", error);
      setPasswordError(error instanceof Error ? error.message : "Unable to change password.");
    } finally {
      setPasswordSaving(false);
    }
  };

  const secureLogout = async () => {
    setPasswordError("");
    setLoggingOut(true);
    try {
      await logoutAdmin();
      navigate("/admin/login", { replace: true });
    } catch (error) {
      console.error("Secure admin logout error:", error);
      setPasswordError(error instanceof Error ? error.message : "Unable to sign out.");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#d71920]">
            <span className="h-[3px] w-6 rounded-full bg-[#d71920]" />
            Admin control center
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Settings
          </h1>
          <p className="admin-settings-muted mt-2 max-w-2xl text-sm leading-6">
            Manage your dealership profile, inventory defaults, notifications and account security.
          </p>
        </div>
        <span className="admin-settings-muted inline-flex min-h-10 items-center gap-2 self-start rounded-xl border px-3 text-xs font-medium sm:self-auto">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Changes are saved securely to the dealership database
        </span>
      </header>

      {loadError && (
        <div className="flex flex-col gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-800 sm:flex-row sm:items-center sm:justify-between">
          <p role="alert">{loadError}</p>
          <button
            type="button"
            onClick={() => void loadSettings()}
            className="min-h-10 rounded-lg border border-red-300 px-3 font-semibold hover:bg-red-100"
          >
            Try again
          </button>
        </div>
      )}

      <fieldset disabled={loading} className="grid min-w-0 gap-5 border-0 p-0 xl:grid-cols-2">
        <SettingsCard
          id="appearance"
          title="Appearance"
          description="Choose the look used throughout the authenticated Admin Panel."
          icon={Sun}
        >
          <div className="grid grid-cols-2 gap-3">
            {([
              { value: "light", title: "Light mode", Icon: Sun },
              { value: "dark", title: "Dark mode", Icon: Moon },
            ] as const).map(({ value, title, Icon }) => (
              <button
                key={value}
                type="button"
                aria-pressed={theme === value}
                onClick={() => setTheme(value)}
                className={`flex min-h-14 items-center justify-center gap-2 rounded-xl border px-3 text-sm font-semibold transition ${
                  theme === value
                    ? "border-[#d71920] bg-[#d71920]/[0.06] text-[#d71920] ring-2 ring-[#d71920]/15"
                    : "admin-settings-muted admin-settings-input hover:border-[#d71920]/50"
                }`}
              >
                <Icon size={18} />
                {title}
              </button>
            ))}
          </div>
          <p className="admin-settings-muted mt-3 text-xs">
            Your appearance preference is stored in this browser and restored after refresh or sign-in.
          </p>
        </SettingsCard>

        <SettingsCard
          id="business-profile"
          title="Business profile"
          description="Update the dealership identity and primary contact details."
          icon={Building2}
        >
          <form
            className="space-y-4"
            onSubmit={(event) => void saveSection(event, "businessProfile")}
          >
            <Field label="Business name">
              <input
                required
                maxLength={120}
                value={settings.businessProfile.businessName}
                onChange={(event) =>
                  setSettings((current) => ({
                    ...current,
                    businessProfile: {
                      ...current.businessProfile,
                      businessName: event.target.value,
                    },
                  }))
                }
                className="admin-settings-input min-h-11 w-full rounded-xl border px-3 text-sm outline-none focus:border-[#d71920] focus:ring-2 focus:ring-[#d71920]/15"
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Contact number">
                <input
                  type="tel"
                  maxLength={24}
                  value={settings.businessProfile.contactNumber}
                  onChange={(event) =>
                    setSettings((current) => ({
                      ...current,
                      businessProfile: {
                        ...current.businessProfile,
                        contactNumber: event.target.value,
                      },
                    }))
                  }
                  className="admin-settings-input min-h-11 w-full rounded-xl border px-3 text-sm outline-none focus:border-[#d71920] focus:ring-2 focus:ring-[#d71920]/15"
                />
              </Field>
              <Field label="Business email">
                <input
                  type="email"
                  maxLength={254}
                  value={settings.businessProfile.email}
                  onChange={(event) =>
                    setSettings((current) => ({
                      ...current,
                      businessProfile: {
                        ...current.businessProfile,
                        email: event.target.value,
                      },
                    }))
                  }
                  className="admin-settings-input min-h-11 w-full rounded-xl border px-3 text-sm outline-none focus:border-[#d71920] focus:ring-2 focus:ring-[#d71920]/15"
                />
              </Field>
            </div>

            <Field label="Business address">
              <textarea
                rows={3}
                maxLength={300}
                value={settings.businessProfile.address}
                onChange={(event) =>
                  setSettings((current) => ({
                    ...current,
                    businessProfile: {
                      ...current.businessProfile,
                      address: event.target.value,
                    },
                  }))
                }
                className="admin-settings-input w-full resize-y rounded-xl border px-3 py-2.5 text-sm outline-none focus:border-[#d71920] focus:ring-2 focus:ring-[#d71920]/15"
              />
            </Field>

            <div>
              <span className="mb-1.5 block text-sm font-semibold">Business logo</span>
              <div className="flex flex-col gap-3 rounded-xl border border-dashed p-3 sm:flex-row sm:items-center">
                <div className="flex h-16 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-white p-2">
                  {settings.businessProfile.logoUrl ? (
                    <img
                      src={settings.businessProfile.logoUrl}
                      alt="Business logo preview"
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : (
                    <ImagePlus size={22} className="text-[#d71920]" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <label className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 text-sm font-semibold hover:border-[#d71920]">
                    {logoUploading ? <Loader2 size={16} className="animate-spin" /> : <ImagePlus size={16} />}
                    {logoUploading ? "Uploading…" : "Upload logo"}
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      disabled={logoUploading}
                      onChange={(event) => void uploadLogo(event)}
                      className="sr-only"
                    />
                  </label>
                  <p className="admin-settings-muted mt-1.5 text-xs">
                    PNG, JPEG or WebP, up to 5 MB. Save the profile to apply it.
                  </p>
                </div>
                {settings.businessProfile.logoUrl && (
                  <button
                    type="button"
                    onClick={() =>
                      setSettings((current) => ({
                        ...current,
                        businessProfile: { ...current.businessProfile, logoUrl: "" },
                      }))
                    }
                    className="min-h-10 rounded-lg px-3 text-sm font-semibold text-[#d71920] hover:bg-[#d71920]/10"
                  >
                    Remove
                  </button>
                )}
              </div>
              {logoError && <p role="alert" className="mt-2 text-sm text-red-700">{logoError}</p>}
            </div>

            {sectionError?.section === "businessProfile" && (
              <SectionMessage message={sectionError.message} error />
            )}
            {savedSection === "businessProfile" && (
              <SectionMessage message="Business profile saved." />
            )}
            <SaveButton
              saving={savingSection === "businessProfile"}
              saved={savedSection === "businessProfile"}
            />
          </form>
        </SettingsCard>

        <SettingsCard
          id="notifications"
          title="Notifications"
          description="Choose which activity types should be enabled for admin notifications."
          icon={BellRing}
        >
          <form
            className="space-y-3"
            onSubmit={(event) => void saveSection(event, "notifications")}
          >
            {([
              ["customerEnquiries", "New customer enquiries", "A customer submits the website enquiry form."],
              ["sellRequests", "New vehicle sell requests", "An owner submits a vehicle for review."],
              ["vehicleUpdates", "Vehicle listing updates", "A vehicle is added or its listing changes."],
            ] as const).map(([key, title, detail]) => (
              <label
                key={key}
                className="admin-settings-muted flex cursor-pointer items-center justify-between gap-4 rounded-xl border p-3.5"
              >
                <span>
                  <span className="block text-sm font-semibold">{title}</span>
                  <span className="mt-0.5 block text-xs">{detail}</span>
                </span>
                <input
                  type="checkbox"
                  checked={settings.notifications[key]}
                  onChange={(event) =>
                    setSettings((current) => ({
                      ...current,
                      notifications: {
                        ...current.notifications,
                        [key]: event.target.checked,
                      },
                    }))
                  }
                  className="h-5 w-5 shrink-0 accent-[#d71920]"
                />
              </label>
            ))}
            <p className="admin-settings-muted text-xs leading-5">
              These preferences are saved to the database. Email, SMS and push delivery are not configured in this project.
            </p>
            {sectionError?.section === "notifications" && (
              <SectionMessage message={sectionError.message} error />
            )}
            {savedSection === "notifications" && (
              <SectionMessage message="Notification preferences saved." />
            )}
            <SaveButton
              saving={savingSection === "notifications"}
              saved={savedSection === "notifications"}
            />
          </form>
        </SettingsCard>

        <SettingsCard
          id="inventory-preferences"
          title="Inventory preferences"
          description="Set the starting values used when creating a vehicle listing."
          icon={Settings2}
        >
          <form
            className="space-y-4"
            onSubmit={(event) => void saveSection(event, "inventoryPreferences")}
          >
            <Field label="Default vehicle location" hint="Applied to new listings; you can change it per vehicle.">
              <input
                maxLength={120}
                value={settings.inventoryPreferences.defaultLocation}
                onChange={(event) =>
                  setSettings((current) => ({
                    ...current,
                    inventoryPreferences: {
                      ...current.inventoryPreferences,
                      defaultLocation: event.target.value,
                    },
                  }))
                }
                className="admin-settings-input min-h-11 w-full rounded-xl border px-3 text-sm outline-none focus:border-[#d71920] focus:ring-2 focus:ring-[#d71920]/15"
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Default fuel type">
                <select
                  value={settings.inventoryPreferences.defaultFuelType}
                  onChange={(event) =>
                    setSettings((current) => ({
                      ...current,
                      inventoryPreferences: {
                        ...current.inventoryPreferences,
                        defaultFuelType: event.target.value,
                      },
                    }))
                  }
                  className="admin-settings-input min-h-11 w-full rounded-xl border px-3 text-sm outline-none focus:border-[#d71920] focus:ring-2 focus:ring-[#d71920]/15"
                >
                  {["Diesel", "Petrol", "CNG", "Electric", "Other"].map((fuel) => (
                    <option key={fuel}>{fuel}</option>
                  ))}
                </select>
              </Field>
              <Field label="Default transmission">
                <select
                  value={settings.inventoryPreferences.defaultTransmission}
                  onChange={(event) =>
                    setSettings((current) => ({
                      ...current,
                      inventoryPreferences: {
                        ...current.inventoryPreferences,
                        defaultTransmission: event.target.value,
                      },
                    }))
                  }
                  className="admin-settings-input min-h-11 w-full rounded-xl border px-3 text-sm outline-none focus:border-[#d71920] focus:ring-2 focus:ring-[#d71920]/15"
                >
                  {["Manual", "Automatic", "Other"].map((transmission) => (
                    <option key={transmission}>{transmission}</option>
                  ))}
                </select>
              </Field>
              <Field label="Default listing status">
                <select
                  value={settings.inventoryPreferences.defaultStatus}
                  onChange={(event) =>
                    setSettings((current) => ({
                      ...current,
                      inventoryPreferences: {
                        ...current.inventoryPreferences,
                        defaultStatus: event.target.value as InventoryPreferences["defaultStatus"],
                      },
                    }))
                  }
                  className="admin-settings-input min-h-11 w-full rounded-xl border px-3 text-sm outline-none focus:border-[#d71920] focus:ring-2 focus:ring-[#d71920]/15"
                >
                  {["Available", "Reserved", "Sold"].map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </Field>
              <label className="admin-settings-muted flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border px-3 text-sm">
                <input
                  type="checkbox"
                  checked={settings.inventoryPreferences.defaultBestSeller}
                  onChange={(event) =>
                    setSettings((current) => ({
                      ...current,
                      inventoryPreferences: {
                        ...current.inventoryPreferences,
                        defaultBestSeller: event.target.checked,
                      },
                    }))
                  }
                  className="h-4 w-4 accent-[#d71920]"
                />
                Mark new listings as best sellers
              </label>
            </div>
            {sectionError?.section === "inventoryPreferences" && (
              <SectionMessage message={sectionError.message} error />
            )}
            {savedSection === "inventoryPreferences" && (
              <SectionMessage message="Inventory preferences saved." />
            )}
            <SaveButton
              saving={savingSection === "inventoryPreferences"}
              saved={savedSection === "inventoryPreferences"}
            />
          </form>
        </SettingsCard>

        <SettingsCard
          id="contact-links"
          title="Contact & social links"
          description="Manage the dealership’s WhatsApp, social and map destinations."
          icon={MapPin}
        >
          <form
            className="space-y-4"
            onSubmit={(event) => void saveSection(event, "contactLinks")}
          >
            <Field label="WhatsApp number" hint="Include the country code when possible.">
              <input
                type="tel"
                maxLength={24}
                value={settings.contactLinks.whatsappNumber}
                onChange={(event) =>
                  setSettings((current) => ({
                    ...current,
                    contactLinks: {
                      ...current.contactLinks,
                      whatsappNumber: event.target.value,
                    },
                  }))
                }
                className="admin-settings-input min-h-11 w-full rounded-xl border px-3 text-sm outline-none focus:border-[#d71920] focus:ring-2 focus:ring-[#d71920]/15"
              />
            </Field>
            <Field label="Facebook URL">
              <input
                type="url"
                maxLength={500}
                value={settings.contactLinks.facebookUrl}
                onChange={(event) =>
                  setSettings((current) => ({
                    ...current,
                    contactLinks: { ...current.contactLinks, facebookUrl: event.target.value },
                  }))
                }
                placeholder="https://facebook.com/your-page"
                className="admin-settings-input min-h-11 w-full rounded-xl border px-3 text-sm outline-none placeholder:text-gray-400 focus:border-[#d71920] focus:ring-2 focus:ring-[#d71920]/15"
              />
            </Field>
            <Field label="Instagram URL">
              <input
                type="url"
                maxLength={500}
                value={settings.contactLinks.instagramUrl}
                onChange={(event) =>
                  setSettings((current) => ({
                    ...current,
                    contactLinks: { ...current.contactLinks, instagramUrl: event.target.value },
                  }))
                }
                placeholder="https://instagram.com/your-profile"
                className="admin-settings-input min-h-11 w-full rounded-xl border px-3 text-sm outline-none placeholder:text-gray-400 focus:border-[#d71920] focus:ring-2 focus:ring-[#d71920]/15"
              />
            </Field>
            <Field label="Google Maps location URL">
              <input
                type="url"
                maxLength={500}
                value={settings.contactLinks.googleMapsUrl}
                onChange={(event) =>
                  setSettings((current) => ({
                    ...current,
                    contactLinks: { ...current.contactLinks, googleMapsUrl: event.target.value },
                  }))
                }
                placeholder="https://maps.google.com/..."
                className="admin-settings-input min-h-11 w-full rounded-xl border px-3 text-sm outline-none placeholder:text-gray-400 focus:border-[#d71920] focus:ring-2 focus:ring-[#d71920]/15"
              />
            </Field>
            {sectionError?.section === "contactLinks" && (
              <SectionMessage message={sectionError.message} error />
            )}
            {savedSection === "contactLinks" && (
              <SectionMessage message="Contact and social links saved." />
            )}
            <SaveButton
              saving={savingSection === "contactLinks"}
              saved={savedSection === "contactLinks"}
            />
          </form>
        </SettingsCard>

        <SettingsCard
          id="security"
          title="Security"
          description="Verify your current password before choosing a new one."
          icon={LockKeyhole}
        >
          <form className="space-y-4" onSubmit={(event) => void changePassword(event)}>
            <Field label="Current password">
              <input
                type="password"
                autoComplete="current-password"
                required
                value={password.currentPassword}
                onChange={(event) =>
                  setPassword((current) => ({
                    ...current,
                    currentPassword: event.target.value,
                  }))
                }
                className="admin-settings-input min-h-11 w-full rounded-xl border px-3 text-sm outline-none focus:border-[#d71920] focus:ring-2 focus:ring-[#d71920]/15"
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="New password" hint="At least 12 characters; maximum 72 UTF-8 bytes.">
                <input
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength={12}
                  value={password.newPassword}
                  onChange={(event) =>
                    setPassword((current) => ({
                      ...current,
                      newPassword: event.target.value,
                    }))
                  }
                  className="admin-settings-input min-h-11 w-full rounded-xl border px-3 text-sm outline-none focus:border-[#d71920] focus:ring-2 focus:ring-[#d71920]/15"
                />
              </Field>
              <Field label="Confirm new password">
                <input
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength={12}
                  value={password.confirmPassword}
                  onChange={(event) =>
                    setPassword((current) => ({
                      ...current,
                      confirmPassword: event.target.value,
                    }))
                  }
                  className="admin-settings-input min-h-11 w-full rounded-xl border px-3 text-sm outline-none focus:border-[#d71920] focus:ring-2 focus:ring-[#d71920]/15"
                />
              </Field>
            </div>
            {passwordError && <SectionMessage message={passwordError} error />}
            <button
              type="submit"
              disabled={passwordSaving}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#d71920]/30 px-4 text-sm font-semibold text-[#d71920] transition hover:bg-[#d71920]/10 disabled:cursor-wait disabled:opacity-60"
            >
              {passwordSaving ? <Loader2 size={16} className="animate-spin" /> : <LockKeyhole size={16} />}
              {passwordSaving ? "Updating…" : "Change password"}
            </button>
            <div className="admin-settings-muted flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-sm">
                Sign out and revoke this browser session.
              </span>
              <button
                type="button"
                disabled={loggingOut}
                onClick={() => void secureLogout()}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold transition hover:border-[#d71920] hover:text-[#d71920] disabled:cursor-wait disabled:opacity-60"
              >
                {loggingOut ? <Loader2 size={16} className="animate-spin" /> : <LogOut size={16} />}
                {loggingOut ? "Signing out…" : "Secure logout"}
              </button>
            </div>
          </form>
        </SettingsCard>
      </fieldset>

      {loading && (
        <div className="admin-settings-muted flex items-center justify-center gap-2 py-2 text-sm">
          <Loader2 size={16} className="animate-spin text-[#d71920]" />
          Loading saved settings…
        </div>
      )}
      {!loading && loadError && (
        <p className="admin-settings-muted text-center text-xs">
          Defaults are shown until settings can be loaded. Saving will require a working admin API connection.
        </p>
      )}
    </div>
  );
};

export default SettingsPage;
