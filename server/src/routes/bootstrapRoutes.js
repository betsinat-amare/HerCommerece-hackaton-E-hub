import express from "express";
import  createAdmin  from "../controllers/bootstrappController.js";

const router = express.Router();

// Only run once manually to create first admin
router.post("/admin", createAdmin);

export default router;
