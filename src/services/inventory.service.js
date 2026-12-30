import Item from "../models/Item.js";
import ApiError from "../utils/ApiError.js";

// Create a new inventory item.
export const createItem = async (data) => {

  // Check whether an item with the same item code already exists.
  const existingItem = await Item.findOne({
    
    itemCode: data.itemCode.toUpperCase()
  });

  // Prevent duplicate item codes.
  if (existingItem) {
    throw new ApiError(409, "Item code already exists");
  }

  // Save the new item in MongoDB.
  return await Item.create(data);
};

// Get inventory items with pagination and search.
export const getItems = async (query) => {

  // Read the requested page and page size.
  const page = Math.max(Number(query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(query.limit) || 10, 1), 100);

  // Calculate how many records should be skipped.
  const skip = (page - 1) * limit;

  // Build a search condition.
  const filter = { isActive: true };

  // Search by item name, item code or category.
  if (query.search) {
    const searchRegex = new RegExp(query.search, "i");

    filter.$or = [
      { name: searchRegex },
      { itemCode: searchRegex },
      { category: searchRegex }
    ];
  }

  // Fetch items and total matching record count.
  const [items, total] = await Promise.all([
    Item.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Item.countDocuments(filter)
  ]);

  // Return the records and pagination details.
  return {
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  };
};

// Update an existing inventory item.
export const updateItem = async (id, data) => {

  // Find the active item and update its fields.
  const item = await Item.findOneAndUpdate(
    { _id: id, isActive: true },
    data,
    {
      new: true,
      runValidators: true
    }
  );

  // Throw an error when the item does not exist.
  if (!item) {
    throw new ApiError(404, "Inventory item not found");
  }

  // Return the updated item.
  return item;
};

// Soft-delete an inventory item.
export const deleteItem = async (id) => {

  // Mark the item inactive instead of permanently deleting it.
  const item = await Item.findOneAndUpdate(
    { _id: id, isActive: true },
    { isActive: false },
    { new: true }
  );

  // Throw an error when the item does not exist.
  if (!item) {
    throw new ApiError(404, "Inventory item not found");
  }

  // Return the updated item.
  return item;
};