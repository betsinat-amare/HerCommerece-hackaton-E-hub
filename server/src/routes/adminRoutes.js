import express from "express";
import  protect  from "../middlewares/authMiddleware.js";
import  authorizeRoles  from "../middlewares/roleMiddleware.js";
import { createAdmin, updateAdmin, deleteAdmin, getAllAdmins } from "../controllers/adminController.js";

const router = express.Router();

// Protect all routes and allow only admins
router.use(protect, authorizeRoles("admin"));

router.post("/", createAdmin);
router.get("/", getAllAdmins);
router.put("/:id", updateAdmin);
router.delete("/:id", deleteAdmin);

export default router;
