const express = require("express");
const BusinessSettings = require("../models/BusinessSettings");
const { requireAdmin } = require("../middleware/requireAdmin");
const { validateBusinessSettingsUpdate } = require("../utils/businessSettings");

const router = express.Router();
const settingsKey = "primary";

router.use(requireAdmin);

router.get("/", async (req, res) => {
  try {
    const settings = await BusinessSettings.findOneAndUpdate(
      { key: settingsKey },
      { $setOnInsert: { key: settingsKey } },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    ).lean();
    return res.json({ success: true, settings });
  } catch (error) {
    console.error("Load business settings failed:", error.name);
    return res.status(500).json({
      success: false,
      message: "Unable to load business settings.",
    });
  }
});

router.patch("/", async (req, res) => {
  const { updates, error } = validateBusinessSettingsUpdate(req.body);
  if (error) {
    return res.status(400).json({ success: false, message: error });
  }

  try {
    const settings = await BusinessSettings.findOneAndUpdate(
      { key: settingsKey },
      { $set: updates, $setOnInsert: { key: settingsKey } },
      { new: true, upsert: true, setDefaultsOnInsert: true, runValidators: true }
    ).lean();
    return res.json({
      success: true,
      message: "Settings saved successfully.",
      settings,
    });
  } catch (saveError) {
    console.error("Save business settings failed:", saveError.name);
    return res.status(500).json({
      success: false,
      message: "Unable to save business settings.",
    });
  }
});

module.exports = router;
