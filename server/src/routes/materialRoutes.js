import express from "express";
import  protect  from "../middlewares/authMiddleware.js";
import  authorizeRoles  from "../middlewares/roleMiddleware.js";
import { addMaterial, updateMaterial, deleteMaterial, getMaterialsByTrack,} from "../controllers/materialController.js";

const router = express.Router();

// Add material: both user and admin
router.post("/", protect, authorizeRoles("user", "admin"), addMaterial);

// Update/Delete material: admin only
router.put("/:id", protect, authorizeRoles("admin"), updateMaterial);
router.delete("/:id", protect, authorizeRoles("admin"), deleteMaterial);

// Get materials: all authenticated users
router.get("/:track", protect, authorizeRoles("user", "admin"), getMaterialsByTrack);

export default router;
