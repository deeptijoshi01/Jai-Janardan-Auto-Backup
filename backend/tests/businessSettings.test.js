const test = require("node:test");
const assert = require("node:assert/strict");
const { validateBusinessSettingsUpdate } = require("../utils/businessSettings");

const validProfile = {
  businessName: "Jai Janardan Auto",
  logoUrl: "https://res.cloudinary.com/example/image/upload/logo.webp",
  contactNumber: "+91 98818 80312",
  email: "hello@example.com",
  address: "Pune, Maharashtra",
};

test("business settings validation accepts normalized settings sections", () => {
  const result = validateBusinessSettingsUpdate({
    businessProfile: validProfile,
    notifications: {
      customerEnquiries: true,
      sellRequests: false,
      vehicleUpdates: true,
    },
  });

  assert.equal(result.error, undefined);
  assert.equal(result.updates.businessProfile.businessName, validProfile.businessName);
  assert.equal(result.updates.notifications.sellRequests, false);
});

test("business settings validation rejects unsafe URLs and unsupported fields", () => {
  const unsafeLogo = validateBusinessSettingsUpdate({
    businessProfile: { ...validProfile, logoUrl: "javascript:alert(1)" },
  });
  const extraField = validateBusinessSettingsUpdate({
    notifications: {
      customerEnquiries: true,
      sellRequests: true,
      vehicleUpdates: true,
      webhookSecret: "should-not-be-saved",
    },
  });

  assert.match(unsafeLogo.error, /HTTPS URL/);
  assert.match(extraField.error, /unsupported field/);
});

test("business settings validation rejects invalid inventory preferences", () => {
  const result = validateBusinessSettingsUpdate({
    inventoryPreferences: {
      defaultLocation: "Pune",
      defaultFuelType: "Nuclear",
      defaultTransmission: "Manual",
      defaultStatus: "Available",
      defaultBestSeller: false,
    },
  });

  assert.match(result.error, /valid default fuel type/);
});
