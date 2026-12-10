const mongoose = require("mongoose");

const businessSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: "primary" },
    businessProfile: {
      businessName: { type: String, trim: true, maxlength: 120, default: "Jai Janardan Auto" },
      logoUrl: { type: String, trim: true, maxlength: 500, default: "" },
      contactNumber: { type: String, trim: true, maxlength: 24, default: "" },
      email: { type: String, trim: true, lowercase: true, maxlength: 254, default: "" },
      address: { type: String, trim: true, maxlength: 300, default: "" },
    },
    notifications: {
      customerEnquiries: { type: Boolean, default: true },
      sellRequests: { type: Boolean, default: true },
      vehicleUpdates: { type: Boolean, default: true },
    },
    inventoryPreferences: {
      defaultLocation: { type: String, trim: true, maxlength: 120, default: "" },
      defaultFuelType: {
        type: String,
        enum: ["Diesel", "Petrol", "CNG", "Electric", "Other"],
        default: "Diesel",
      },
      defaultTransmission: {
        type: String,
        enum: ["Manual", "Automatic", "Other"],
        default: "Manual",
      },
      defaultStatus: {
        type: String,
        enum: ["Available", "Reserved", "Sold"],
        default: "Available",
      },
      defaultBestSeller: { type: Boolean, default: false },
    },
    contactLinks: {
      whatsappNumber: { type: String, trim: true, maxlength: 24, default: "" },
      facebookUrl: { type: String, trim: true, maxlength: 500, default: "" },
      instagramUrl: { type: String, trim: true, maxlength: 500, default: "" },
      googleMapsUrl: { type: String, trim: true, maxlength: 500, default: "" },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("BusinessSettings", businessSettingsSchema);
