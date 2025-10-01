import express from "express";
import {
  upload,
  uploadExcel,
  getUserFiles,
} from "../controllers/fileController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/upload", protect, upload.single("file"), uploadExcel);
router.get("/myfiles", protect, getUserFiles);

export default router;
