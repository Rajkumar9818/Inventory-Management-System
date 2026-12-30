import express from "express";

import { getDashboard } from "../controllers/dashboard.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";

// Create the dashboard router.
const router = express.Router();

// Require authentication to access dashboard information.
router.get("/", authenticate, getDashboard);

// Export the dashboard router.
export default router;