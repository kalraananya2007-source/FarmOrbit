import express from "express";
import Crop from "../models/Crop.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// All crop operations require a valid login token.
router.use(authMiddleware);

// GET only the logged-in user's crops.
router.get("/", async (req, res) => {
  try {
    const crops = await Crop.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: crops.length, data: crops });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch crops." });
  }
});

// ADD a crop for the logged-in user.
router.post("/", async (req, res) => {
  try {
    const { name, type, location, plantingDate, status } = req.body;
    if (!name?.trim() || !type?.trim() || !location?.trim() || !plantingDate) {
      return res.status(400).json({ success: false, message: "Please provide all required crop fields." });
    }
    const crop = await Crop.create({
      userId: req.user._id,
      name: name.trim(),
      type: type.trim(),
      location: location.trim(),
      plantingDate,
      status
    });
    res.status(201).json({ success: true, message: "Crop added successfully", data: crop });
  } catch (error) {
    res.status(error.name === "ValidationError" ? 400 : 500).json({
      success: false,
      message: error.name === "ValidationError" ? error.message : "Failed to add crop."
    });
  }
});

// UPDATE only a crop owned by the logged-in user.
router.put("/:id", async (req, res) => {
  try {
    const { name, type, location, plantingDate, status } = req.body;
    const crop = await Crop.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { name, type, location, plantingDate, status },
      { new: true, runValidators: true }
    );
    if (!crop) return res.status(404).json({ success: false, message: "Crop not found." });
    res.status(200).json({ success: true, message: "Crop updated successfully", data: crop });
  } catch (error) {
    res.status(400).json({ success: false, message: "Failed to update crop. Check the crop ID and fields." });
  }
});

// DELETE only a crop owned by the logged-in user.
router.delete("/:id", async (req, res) => {
  try {
    const crop = await Crop.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!crop) return res.status(404).json({ success: false, message: "Crop not found." });
    res.status(200).json({ success: true, message: "Crop deleted successfully" });
  } catch (error) {
    res.status(400).json({ success: false, message: "Invalid crop ID." });
  }
});

export default router;
