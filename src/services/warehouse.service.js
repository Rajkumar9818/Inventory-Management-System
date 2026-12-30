import Warehouse from "../models/Warehouse.js";
import ApiError from "../utils/ApiError.js";

// Create a warehouse.
export const createWarehouse = async (data) => {

  // Check whether the warehouse code already exists.
  const existing = await Warehouse.findOne({
    code: data.code.toUpperCase()
  });

  // Prevent duplicate warehouse codes.
  if (existing) {
    throw new ApiError(409, "Warehouse code already exists");
  }

  // Create and return the warehouse.
  return await Warehouse.create(data);
};

// Get all active warehouses.
export const getWarehouses = async () => {

  // Fetch active warehouses sorted by name.
  return await Warehouse.find({ isActive: true }).sort({ name: 1 });
};

// Update warehouse information.
export const updateWarehouse = async (id, data) => {

  // Find and update the active warehouse.
  const warehouse = await Warehouse.findOneAndUpdate(
    { _id: id, isActive: true },
    data,
    { new: true, runValidators: true }
  );

  // Return an error if the warehouse does not exist.
  if (!warehouse) {
    throw new ApiError(404, "Warehouse not found");
  }

  // Return the updated warehouse.
  return warehouse;
};

// Deactivate a warehouse.
export const deleteWarehouse = async (id) => {

  // Find the active warehouse.
  const warehouse = await Warehouse.findOne({
    _id: id,
    isActive: true
  });

  // Check whether the warehouse exists.
  if (!warehouse) {
    throw new ApiError(404, "Warehouse not found");
  }

  // Deactivate the warehouse instead of deleting its history.
  warehouse.isActive = false;

  // Save the updated warehouse.
  await warehouse.save();

  // Return the deactivated warehouse.
  return warehouse;
};