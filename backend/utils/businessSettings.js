const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9][0-9\s()-]{6,22}$/;
const fuelTypes = ["Diesel", "Petrol", "CNG", "Electric", "Other"];
const transmissions = ["Manual", "Automatic", "Other"];
const vehicleStatuses = ["Available", "Reserved", "Sold"];

const isPlainObject = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);

const readText = (value, { label, maxLength, optional = false }) => {
  if (typeof value !== "string") {
    return { error: `${label} must be text.` };
  }
  const text = value.trim();
  if ((!optional && !text) || text.length > maxLength) {
    return { error: `${label} is required and must be no more than ${maxLength} characters.` };
  }
  return { value: text };
};

const validatePhone = (value, label) => {
  const result = readText(value, { label, maxLength: 24, optional: true });
  if (result.error) return result;
  if (result.value && !phonePattern.test(result.value)) {
    return { error: `Enter a valid ${label.toLowerCase()}.` };
  }
  return result;
};

const validateUrl = (value, label) => {
  const result = readText(value, { label, maxLength: 500, optional: true });
  if (result.error) return result;
  if (!result.value) return result;
  try {
    const url = new URL(result.value);
    if (url.protocol !== "https:" || url.username || url.password) {
      return { error: `${label} must be a secure HTTPS URL.` };
    }
    return result;
  } catch {
    return { error: `Enter a valid ${label.toLowerCase()}.` };
  }
};

const validateSection = (section, value) => {
  if (!isPlainObject(value)) {
    return { error: `${section} must be an object.` };
  }

  const fields = {
    businessProfile: {
      businessName: (v) => readText(v, { label: "Business name", maxLength: 120 }),
      logoUrl: (v) => validateUrl(v, "Logo URL"),
      contactNumber: (v) => validatePhone(v, "Contact number"),
      email: (v) => {
        const result = readText(v, { label: "Email", maxLength: 254, optional: true });
        if (result.error || !result.value) return result;
        return emailPattern.test(result.value) ? result : { error: "Enter a valid email address." };
      },
      address: (v) => readText(v, { label: "Business address", maxLength: 300, optional: true }),
    },
    notifications: {
      customerEnquiries: (v) => typeof v === "boolean" ? { value: v } : { error: "Customer enquiry notification preference must be enabled or disabled." },
      sellRequests: (v) => typeof v === "boolean" ? { value: v } : { error: "Sell request notification preference must be enabled or disabled." },
      vehicleUpdates: (v) => typeof v === "boolean" ? { value: v } : { error: "Vehicle update notification preference must be enabled or disabled." },
    },
    inventoryPreferences: {
      defaultLocation: (v) => readText(v, { label: "Default vehicle location", maxLength: 120, optional: true }),
      defaultFuelType: (v) => fuelTypes.includes(v) ? { value: v } : { error: "Choose a valid default fuel type." },
      defaultTransmission: (v) => transmissions.includes(v) ? { value: v } : { error: "Choose a valid default transmission." },
      defaultStatus: (v) => vehicleStatuses.includes(v) ? { value: v } : { error: "Choose a valid default listing status." },
      defaultBestSeller: (v) => typeof v === "boolean" ? { value: v } : { error: "Default best-seller preference must be enabled or disabled." },
    },
    contactLinks: {
      whatsappNumber: (v) => validatePhone(v, "WhatsApp number"),
      facebookUrl: (v) => validateUrl(v, "Facebook URL"),
      instagramUrl: (v) => validateUrl(v, "Instagram URL"),
      googleMapsUrl: (v) => validateUrl(v, "Google Maps URL"),
    },
  }[section];

  if (!fields) return { error: "Choose a valid settings section." };
  const allowedFields = new Set(Object.keys(fields));
  if (Object.keys(value).some((key) => !allowedFields.has(key))) {
    return { error: `${section} contains an unsupported field.` };
  }

  const normalized = {};
  for (const [field, validate] of Object.entries(fields)) {
    const result = validate(value[field]);
    if (result.error) return result;
    normalized[field] = result.value;
  }
  return { value: normalized };
};

const validateBusinessSettingsUpdate = (body) => {
  if (!isPlainObject(body)) {
    return { error: "Provide valid settings." };
  }
  const sections = ["businessProfile", "notifications", "inventoryPreferences", "contactLinks"];
  const keys = Object.keys(body);
  if (!keys.length || keys.some((key) => !sections.includes(key))) {
    return { error: "Choose one or more valid settings sections." };
  }

  const updates = {};
  for (const section of keys) {
    const result = validateSection(section, body[section]);
    if (result.error) return result;
    updates[section] = result.value;
  }
  return { updates };
};

module.exports = { validateBusinessSettingsUpdate };
