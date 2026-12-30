import asyncHandler from "../utils/asyncHandler.js";

import Stock from "../models/Stock.js";
import Item from "../models/Item.js";
import Warehouse from "../models/Warehouse.js";
import StockTransaction from "../models/StockTransaction.js";

// Get dashboard summary and warehouse-wise stock.
export const getDashboard = asyncHandler(async (req, res) => {

  // Calculate total active inventory items.
  const totalItems = await Item.countDocuments({ isActive: true });

  // Calculate total active warehouses.
  const totalWarehouses = await Warehouse.countDocuments({
    isActive: true
  });

  // Calculate the total quantity across all warehouses.
  const totalStockResult = await Stock.aggregate([
    {
      $group: {
        _id: null,
        totalQuantity: { $sum: "$quantity" }
      }
    }
  ]);

  // Get the total available stock or zero.
  const totalAvailableStock = totalStockResult[0]?.totalQuantity || 0;

  // Find stock records with their related item information.
  const stockRecords = await Stock.find()
    .populate("item", "name itemCode minimumStockLevel")
    .populate("warehouse", "name code");

  // Find items whose warehouse-specific quantity is below their threshold.
  const lowStockItems = stockRecords.filter((stock) => {
    return (
      stock.item &&
      stock.quantity <= stock.item.minimumStockLevel
    );
  });

  // Calculate stock quantity warehouse-wise.
  const warehouseWiseStock = await Stock.aggregate([
    {
      $group: {
        _id: "$warehouse",
        totalQuantity: { $sum: "$quantity" }
      }
    },
    {
      $lookup: {
        from: "warehouses",
        localField: "_id",
        foreignField: "_id",
        as: "warehouse"
      }
    },
    {
      $unwind: "$warehouse"
    },
    {
      $project: {
        _id: 0,
        warehouseName: "$warehouse.name",
        warehouseCode: "$warehouse.code",
        totalQuantity: 1
      }
    }
  ]);

  // Fetch the latest five stock transactions.
  const recentTransactions = await StockTransaction.find()
    .populate("item", "name itemCode")
    .populate("createdBy", "name")
    .sort({ createdAt: -1 })
    .limit(5);

  // Return all dashboard information.
  res.status(200).json({
    success: true,
    data: {
      totalItems,
      totalWarehouses,
      totalAvailableStock,
      lowStockCount: lowStockItems.length,
      lowStockItems,
      warehouseWiseStock,
      recentTransactions
    }
  });
});