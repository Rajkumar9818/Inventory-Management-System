import mongoose from "mongoose";

// Define the stock transaction schema.
const stockTransactionSchema = new mongoose.Schema(
  {
    // Identify the type of stock movement.
    transactionType: {
      type: String,
      enum: ["INWARD", "OUTWARD", "TRANSFER"],
      required: true
    },

    // Reference the inventory item.
    item: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Item",
      required: true
    },

    // Warehouse from which stock is issued.
    fromWarehouse: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Warehouse",
      default: null
    },

    // Warehouse receiving the stock.
    toWarehouse: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Warehouse",
      default: null
    },

    // Quantity involved in the transaction.
    quantity: {
      type: Number,
      required: true,
      min: 1
    },

    // Optional transaction remarks.
    remarks: {
      type: String,
      default: ""
    },

    // User who performed the transaction.
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    // Transaction date.
    transactionDate: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

// Export the StockTransaction model.
const StockTransaction = mongoose.model(
  "StockTransaction",
  stockTransactionSchema
);

export default StockTransaction;