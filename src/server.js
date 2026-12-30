import dotenv from "dotenv";

// Load environment variables before initializing the application.
dotenv.config();

import app from "./app.js";
import connectDB from "./config/db.js";

// Read the server port from environment variables.
const PORT = process.env.PORT || 5000;

// Start the backend application.
const startServer = async () => {
  try {

    // Ensure JWT secret is configured before starting.
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing in environment variables");
    }

    // Connect to MongoDB before accepting requests.
    await connectDB();

    // Start the Express HTTP server.
    const server = app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV}`);
    });

    // Gracefully close the HTTP server when termination is requested.
    const shutdown = () => {
      server.close(async () => {
        console.log("HTTP server closed");

        // Close the MongoDB connection.
        const mongoose = await import("mongoose");
        await mongoose.default.connection.close();

        // Exit successfully.
        process.exit(0);
      });
    };

    // Handle termination signals.
    process.on("SIGTERM", shutdown);
    process.on("SIGINT", shutdown);

  } catch (error) {

    // Display startup errors.
    console.error("Server startup failed:", error.message);

    // Exit with failure status.
    process.exit(1);
  }
};

// Execute the server startup function.
startServer();