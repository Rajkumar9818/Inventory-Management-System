import mongoose from "mongoose";

// Define the stock schema.
const stockSchema = new mongoose.Schema(
  {
    // Reference the inventory item.
    item: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Item",
      required: true
    },

    // Reference the warehouse.
    warehouse: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Warehouse",
      required: true
    },

    // Current available stock quantity.
    quantity: {
      type: Number,
      required: true,
      default: 0,
      min: 0
    }
  },
  {
    timestamps: true
  }
);

// Ensure one stock record per item and warehouse combination.
stockSchema.index(
  { item: 1, warehouse: 1 },
  { unique: true }
);

// Export the Stock model.
const Stock = mongoose.model("Stock", stockSchema);

export default Stock;