import express from "express";
import {
  getChartData,
  getFileHeaders,
} from "../controllers/chartController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/data", protect, getChartData); // Get chart dataset
router.get("/headers/:fileId", protect, getFileHeaders); // Get available headers

export default router;
