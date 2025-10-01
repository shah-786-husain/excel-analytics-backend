import express from "express";
import {
  getUsers,
  deleteUser,
  getFiles,
  deleteFile,
  updateUserRole,
} from "../controllers/adminController.js";
import protect from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

const router = express.Router();

// Apply both middlewares for all admin routes
router.use(protect, adminOnly);

router.get("/users", getUsers);
router.delete("/users/:id", deleteUser);
router.put("/users/:id/role", updateUserRole);
router.get("/files", getFiles);
router.delete("/files/:id", deleteFile);

export default router;
