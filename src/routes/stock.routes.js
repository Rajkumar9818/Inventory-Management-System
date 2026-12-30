import express from "express";

import {
  inward,
  outward,
  transfer,
  getStock,
  getHistory
} from "../controllers/stock.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";
import authorizeRoles from "../middlewares/role.middleware.js";

// Create the stock router.
const router = express.Router();

// Require JWT authentication for all stock APIs.
router.use(authenticate);

// Allow Admin and Viewer to see stock.
router.get("/", getStock);

// Only Admin can receive inventory.
router.post("/inward", authorizeRoles("ADMIN"), inward);

// Only Admin can issue inventory.
router.post("/outward", authorizeRoles("ADMIN"), outward);

// Only Admin can transfer inventory.
router.post("/transfer", authorizeRoles("ADMIN"), transfer);

// Allow Admin and Viewer to view transaction history.
router.get("/history", getHistory);

// Export the stock router.
export default router;