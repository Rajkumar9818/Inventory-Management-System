// Handle all application errors in one place.
const errorMiddleware = (err, req, res, next) => {

  // Use the provided HTTP status code or default to 500.
  let statusCode = err.statusCode || 500;

  // Use the error message or a generic server error message.
  let message = err.message || "Internal Server Error";

  // Handle invalid MongoDB ObjectId errors.
  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid resource ID";
  }

  // Handle MongoDB duplicate key errors.
  if (err.code === 11000) {
    statusCode = 409;
    message = "Duplicate value already exists";
  }

  // Handle Mongoose validation errors.
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = err.message;
  }

  // Handle invalid or expired JWT errors.
  if (err.name === "JsonWebTokenError") {
    statusCode = 401;
    message = "Invalid authentication token";
  }

  if (err.name === "TokenExpiredError") {
    statusCode = 401;
    message = "Authentication token has expired";
  }

  // Display error details in development mode.
  if (process.env.NODE_ENV === "development") {
    console.error(err);
  }

  // Send a consistent error response.
  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === "development" && {
      stack: err.stack
    })
  });
};

// Export the global error handler.
export default errorMiddleware;