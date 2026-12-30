import asyncHandler from "../utils/asyncHandler.js";

import {
  stockInward,
  stockOutward,
  transferStock,
  getAllStock,
  getStockHistory
} from "../services/stock.service.js";

// Handle stock inward requests.
export const inward = asyncHandler(async (req, res) => {

  // Extract stock details from the request body.
  const { itemId, warehouseId, quantity, remarks } = req.body;

  // Execute the stock inward operation.
  const result = await stockInward({
    itemId,
    warehouseId,
    quantity,
    remarks,
    userId: req.user._id
  });

  // Return the successful operation response.
  res.status(200).json({
    success: true,
    message: result.message
  });
});

// Handle stock outward requests.
export const outward = asyncHandler(async (req, res) => {

  // Extract stock details from the request body.
  const { itemId, warehouseId, quantity, remarks } = req.body;

  // Execute the stock outward operation.
  const result = await stockOutward({
    itemId,
    warehouseId,
    quantity,
    remarks,
    userId: req.user._id
  });

  // Return the successful operation response.
  res.status(200).json({
    success: true,
    message: result.message
  });
});

// Handle warehouse stock transfer requests.
export const transfer = asyncHandler(async (req, res) => {

  // Extract transfer details from the request body.
  const {
    itemId,
    fromWarehouse,
    toWarehouse,
    quantity,
    remarks
  } = req.body;

  // Execute the warehouse transfer.
  const result = await transferStock({
    itemId,
    fromWarehouse,
    toWarehouse,
    quantity,
    remarks,
    userId: req.user._id
  });

  // Return the transfer response.
  res.status(200).json({
    success: true,
    message: result.message
  });
});

// Get current stock across warehouses.
export const getStock = asyncHandler(async (req, res) => {

  // Fetch available stock.
  const stock = await getAllStock();

  // Return stock information.
  res.status(200).json({
    success: true,
    data: stock
  });
});

// Get stock movement history.
export const getHistory = asyncHandler(async (req, res) => {

  // Apply the filters received from query parameters.
  const history = await getStockHistory(req.query);

  // Return stock transaction records.
  res.status(200).json({
    success: true,
    data: history
  });
});