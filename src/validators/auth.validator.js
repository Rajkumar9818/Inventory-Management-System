import { body } from "express-validator";

// Validate the login request body.
export const loginValidator = [

  // Email must be a valid email address.
  body("email")
    .trim()
    .isEmail()
    .withMessage("Please enter a valid email"),

  // Password must be provided.
  body("password")
    .notEmpty()
    .withMessage("Password is required")
];