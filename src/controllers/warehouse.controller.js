import asyncHandler from "../utils/asyncHandler.js";

import {
  createWarehouse,
  getWarehouses,
  updateWarehouse,
  deleteWarehouse
} from "../services/warehouse.service.js";

// Create a warehouse.
export const addWarehouse = asyncHandler(async (req, res) => {

  // Call the warehouse service.
  const warehouse = await createWarehouse(req.body);

  // Return the created warehouse.
  res.status(201).json({
    success: true,
    message: "Warehouse created successfully",
    data: warehouse
  });
});

// Fetch all active warehouses.
export const listWarehouses = asyncHandler(async (req, res) => {

  // Fetch warehouse records.
  const warehouses = await getWarehouses();

  // Return the warehouse list.
  res.status(200).json({
    success: true,
    data: warehouses
  });
});

// Update warehouse details.
export const editWarehouse = asyncHandler(async (req, res) => {

  // Update the warehouse using its ID.
  const warehouse = await updateWarehouse(req.params.id, req.body);

  // Return the updated warehouse.
  res.status(200).json({
    success: true,
    message: "Warehouse updated successfully",
    data: warehouse
  });
});

// Deactivate a warehouse.
export const removeWarehouse = asyncHandler(async (req, res) => {

  // Deactivate the requested warehouse.
  const warehouse = await deleteWarehouse(req.params.id);

  // Return the operation result.
  res.status(200).json({
    success: true,
    message: "Warehouse deactivated successfully",
    data: warehouse
  });
});