import mongoose from "mongoose";

// Connect the application to MongoDB.
const connectDB = async () => {
  try {
    // Establish MongoDB connection using the URI from environment variables.
    const connection = await mongoose.connect(process.env.MONGO_URI);

    // Display the connected database host.
    console.log(`MongoDB Connected: ${connection.connection.host}`);

  } catch (error) {
    // Display database connection errors.
    console.error("MongoDB Connection Failed:", error.message);

    // Stop the application if the database connection fails.
    process.exit(1);
  }
};

// Export the database connection function.
export default connectDB;