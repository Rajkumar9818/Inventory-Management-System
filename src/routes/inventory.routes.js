import express from "express";

import {
  createInventoryItem,
  getInventoryItems,
  updateInventoryItem,
  deleteInventoryItem
} from "../controllers/inventory.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";
import authorizeRoles from "../middlewares/role.middleware.js";

// Create the inventory router.
const router = express.Router();

// Require authentication for every inventory endpoint.
router.use(authenticate);

// Allow Admin and Viewer to view inventory.
router.get("/", getInventoryItems);

// Only Admin can create inventory items.
router.post("/", authorizeRoles("ADMIN"), createInventoryItem);

// Only Admin can update inventory items.
router.put("/:id", authorizeRoles("ADMIN"), updateInventoryItem);

// Only Admin can deactivate inventory items.
router.delete("/:id", authorizeRoles("ADMIN"), deleteInventoryItem);

// Export the router.
export default router;