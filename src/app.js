import express from "express";
import cors from "cors";
import helmet from "helmet";

// Import authentication and business module routes.
import authRoutes from "./routes/auth.routes.js";
import inventoryRoutes from "./routes/inventory.routes.js";
import warehouseRoutes from "./routes/warehouse.routes.js";
import stockRoutes from "./routes/stock.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";

// Import global error middleware.
import errorMiddleware from "./middlewares/error.middleware.js";

// Create the Express application.
const app = express();

// Add HTTP security headers.
app.use(helmet());

// Allow requests from the React frontend.
app.use(cors({
   origin: "http://localhost:5173",
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// Parse incoming JSON request bodies.
app.use(express.json({ limit: "10kb" }));

// Parse URL-encoded request bodies.
app.use(express.urlencoded({ extended: true }));

// Basic health-check endpoint.
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Inventory Management API is running"
  });
});

// Register authentication routes.
app.use("/api/auth", authRoutes);

// Register inventory routes.
app.use("/api/inventory", inventoryRoutes);

// Register warehouse routes.
app.use("/api/warehouses", warehouseRoutes);

// Register stock management routes.
app.use("/api/stock", stockRoutes);

// Register dashboard routes.
app.use("/api/dashboard", dashboardRoutes);

// Return a response for unknown API endpoints.
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`
  });
});

// Register the global error handler after all routes.
app.use(errorMiddleware);

// Export the configured Express application.
export default app;