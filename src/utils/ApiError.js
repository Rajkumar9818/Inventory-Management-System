// Custom error class for handling application errors.
class ApiError extends Error {
  constructor(statusCode, message) {
    // Pass the error message to the parent Error class.
    super(message);

    // Store the HTTP status code.
    this.statusCode = statusCode;

    // Mark this as an operational application error.
    this.isOperational = true;

    // Capture the error stack for debugging.
    Error.captureStackTrace(this, this.constructor);
  }
}

// Export the custom error class.
export default ApiError;