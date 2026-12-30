import mongoose from "mongoose";

import Stock from "../models/Stock.js";
import StockTransaction from "../models/StockTransaction.js";
import Item from "../models/Item.js";
import Warehouse from "../models/Warehouse.js";

import ApiError from "../utils/ApiError.js";

// Validate that the item and warehouse exist and are active.
const validateReferences = async (itemId, warehouseIds, session) => {

  // Find the requested active inventory item.
  const item = await Item.findOne({
    _id: itemId,
    isActive: true
  }).session(session);

  // Reject invalid or inactive items.
  if (!item) {
    throw new ApiError(404, "Active inventory item not found");
  }

  // Find all requested active warehouses.
  const warehouses = await Warehouse.find({
    _id: { $in: warehouseIds },
    isActive: true
  }).session(session);

  // Ensure all requested warehouses exist.
  if (warehouses.length !== warehouseIds.length) {
    throw new ApiError(404, "One or more warehouses are invalid");
  }
};

// Record received inventory and increase warehouse stock.
export const stockInward = async ({
  itemId,
  warehouseId,
  quantity,
  userId,
  remarks
}) => {

  // Validate the quantity.
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new ApiError(400, "Quantity must be a positive integer");
  }

  // Start a MongoDB transaction session.
  const session = await mongoose.startSession();

  try {

    // Execute all stock changes in one transaction.
    await session.withTransaction(async () => {

      // Validate the item and warehouse.
      await validateReferences(itemId, [warehouseId], session);

      // Increase stock or create a new stock record.
      await Stock.findOneAndUpdate(
        {
          item: itemId,
          warehouse: warehouseId
        },
        {
          $inc: { quantity }
        },
        {
          upsert: true,
          new: true,
          session,
          setDefaultsOnInsert: true
        }
      );

      // Save the inward transaction history.
      await StockTransaction.create(
        [{
          transactionType: "INWARD",
          item: itemId,
          toWarehouse: warehouseId,
          quantity,
          remarks,
          createdBy: userId
        }],
        { session }
      );
    });

    // Return a success message after transaction commit.
    return { message: "Stock inward completed successfully" };

  } finally {

    // Always release the database session.
    await session.endSession();
  }
};

// Issue inventory and decrease warehouse stock.
export const stockOutward = async ({
  itemId,
  warehouseId,
  quantity,
  userId,
  remarks
}) => {

  // Validate the quantity.
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new ApiError(400, "Quantity must be a positive integer");
  }

  // Start a MongoDB transaction session.
  const session = await mongoose.startSession();

  try {

    // Execute stock deduction and history creation atomically.
    await session.withTransaction(async () => {

      // Validate the item and warehouse.
      await validateReferences(itemId, [warehouseId], session);

      // Deduct stock only when enough quantity is available.
      const stock = await Stock.findOneAndUpdate(
        {
          item: itemId,
          warehouse: warehouseId,
          quantity: { $gte: quantity }
        },
        {
          $inc: { quantity: -quantity }
        },
        {
          new: true,
          session
        }
      );

      // Reject the transaction if stock is insufficient.
      if (!stock) {
        throw new ApiError(400, "Insufficient stock available");
      }

      // Save the outward transaction history.
      await StockTransaction.create(
        [{
          transactionType: "OUTWARD",
          item: itemId,
          fromWarehouse: warehouseId,
          quantity,
          remarks,
          createdBy: userId
        }],
        { session }
      );
    });

    // Return success after committing the transaction.
    return { message: "Stock outward completed successfully" };

  } finally {

    // Release the MongoDB session.
    await session.endSession();
  }
};

// Transfer stock between two warehouses.
export const transferStock = async ({
  itemId,
  fromWarehouse,
  toWarehouse,
  quantity,
  userId,
  remarks
}) => {

  // Reject invalid transfer quantities.
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new ApiError(400, "Quantity must be a positive integer");
  }

  // Prevent transferring stock to the same warehouse.
  if (fromWarehouse === toWarehouse) {
    throw new ApiError(400, "Source and destination must be different");
  }

  // Start a MongoDB transaction session.
  const session = await mongoose.startSession();

  try {

    // Perform the complete transfer atomically.
    await session.withTransaction(async () => {

      // Validate the item and both warehouses.
      await validateReferences(
        itemId,
        [fromWarehouse, toWarehouse],
        session
      );

      // Deduct the quantity from the source warehouse.
      const sourceStock = await Stock.findOneAndUpdate(
        {
          item: itemId,
          warehouse: fromWarehouse,
          quantity: { $gte: quantity }
        },
        {
          $inc: { quantity: -quantity }
        },
        {
          new: true,
          session
        }
      );

      // Stop the transfer if the source has insufficient stock.
      if (!sourceStock) {
        throw new ApiError(400, "Insufficient stock in source warehouse");
      }

      // Increase the quantity at the destination warehouse.
      await Stock.findOneAndUpdate(
        {
          item: itemId,
          warehouse: toWarehouse
        },
        {
          $inc: { quantity }
        },
        {
          upsert: true,
          new: true,
          session,
          setDefaultsOnInsert: true
        }
      );

      // Save the transfer transaction history.
      await StockTransaction.create(
        [{
          transactionType: "TRANSFER",
          item: itemId,
          fromWarehouse,
          toWarehouse,
          quantity,
          remarks,
          createdBy: userId
        }],
        { session }
      );
    });

    // Return success after transaction commit.
    return { message: "Stock transferred successfully" };

  } finally {

    // Release the MongoDB session.
    await session.endSession();
  }
};

// Get stock available at all warehouses.
export const getAllStock = async () => {

  // Fetch stock and populate related item and warehouse information.
  return await Stock.find()
    .populate("item", "itemCode name category minimumStockLevel")
    .populate("warehouse", "name code location")
    .sort({ updatedAt: -1 });
};

// Get stock transaction history.
export const getStockHistory = async (query) => {

  // Build transaction filters.
  const filter = {};

  // Filter by transaction type when provided.
  if (query.type) {
    filter.transactionType = query.type;
  }

  // Filter by item when provided.
  if (query.itemId) {
    filter.item = query.itemId;
  }

  // Filter by warehouse involved in the transaction.
  if (query.warehouseId) {
    filter.$or = [
      { fromWarehouse: query.warehouseId },
      { toWarehouse: query.warehouseId }
    ];
  }

  // Return populated transaction history.
  return await StockTransaction.find(filter)
    .populate("item", "itemCode name")
    .populate("fromWarehouse", "name code")
    .populate("toWarehouse", "name code")
    .populate("createdBy", "name email")
    .sort({ transactionDate: -1 });
};