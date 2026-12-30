import asyncHandler from "../utils/asyncHandler.js";

import {
  createItem,
  getItems,
  updateItem,
  deleteItem
} from "../services/inventory.service.js";

// Create an inventory item.
export const createInventoryItem = asyncHandler(async (req, res) => {

  // Pass the request data to the service layer.
  const item = await createItem(req.body);

  // Return the created item.
  res.status(201).json({
    success: true,
    message: "Inventory item created successfully",
    data: item
  });
});

// Get inventory items.
export const getInventoryItems = asyncHandler(async (req, res) => {

  // Pass query parameters for pagination and search.
  const result = await getItems(req.query);

  // Return the inventory list.
  res.status(200).json({
    success: true,
    data: result
  });
});

// Update an inventory item.
export const updateInventoryItem = asyncHandler(async (req, res) => {

  // Extract the item ID from the URL.
  const { id } = req.params;

  // Update the item using the service.
  const item = await updateItem(id, req.body);

  // Return the updated item.
  res.status(200).json({
    success: true,
    message: "Inventory updated successfully",
    data: item
  });
});

// Deactivate an inventory item.
export const deleteInventoryItem = asyncHandler(async (req, res) => {

  // Extract the item ID from the URL.
  const { id } = req.params;

  // Perform the soft deletion.
  const item = await deleteItem(id);

  // Return the result.
  res.status(200).json({
    success: true,
    message: "Inventory item deleted successfully",
    data: item
  });
});