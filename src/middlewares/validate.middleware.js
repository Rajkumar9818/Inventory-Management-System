import { validationResult } from "express-validator";

// Check whether request validation has produced errors.
const validateRequest = (req, res, next) => {

  // Collect all validation errors.
  const errors = validationResult(req);

  // Return a 400 response if validation failed.
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array().map((error) => ({
        field: error.path,
        message: error.msg
      }))
    });
  }

  // Continue when all validation rules pass.
  next();
};

// Export the validation middleware.
export default validateRequest;