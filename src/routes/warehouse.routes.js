import express from "express";

import {
  addWarehouse,
  listWarehouses,
  editWarehouse,
  removeWarehouse
} from "../controllers/warehouse.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";
import authorizeRoles from "../middlewares/role.middleware.js";

// Create the warehouse router.
const router = express.Router();

// Protect all warehouse APIs.
router.use(authenticate);

// Allow authenticated users to view warehouses.
router.get("/", listWarehouses);

// Only Admin can create warehouses.
router.post("/", authorizeRoles("ADMIN"), addWarehouse);

// Only Admin can update warehouses.
router.put("/:id", authorizeRoles("ADMIN"), editWarehouse);

// Only Admin can deactivate warehouses.
router.delete("/:id", authorizeRoles("ADMIN"), removeWarehouse);

// Export the warehouse router.
export default router;