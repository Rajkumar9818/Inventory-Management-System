import mongoose from "mongoose";

// Define the warehouse schema.
const warehouseSchema = new mongoose.Schema(
  {
    // Unique warehouse code.
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true
    },

    // Warehouse name, such as Noida or Mundaka.
    name: {
      type: String,
      required: true,
      trim: true
    },

    // Physical warehouse location.
    location: {
      type: String,
      required: true,
      trim: true
    },

    // Warehouse active status.
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

// Export the Warehouse model.
const Warehouse = mongoose.model("Warehouse", warehouseSchema);

export default Warehouse;