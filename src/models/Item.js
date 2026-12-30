import mongoose from "mongoose";

// Define the inventory item schema.
const itemSchema = new mongoose.Schema(
  {
    // Unique business identifier for the item.
    itemCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true
    },

    // Store the item name.
    name: {
      type: String,
      required: true,
      trim: true
    },

    // Store the item category.
    category: {
      type: String,
      required: true,
      trim: true
    },

    // Store the item's description.
    description: {
      type: String,
      default: ""
    },

    // Minimum quantity before showing a low-stock alert.
    minimumStockLevel: {
      type: Number,
      default: 10,
      min: 0
    },

    // Soft-delete status.
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

// Export the Item model.
const Item = mongoose.model("Item", itemSchema);

export default Item;