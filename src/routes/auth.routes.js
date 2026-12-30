import express from "express";

import {
  login,
  getMe,
  logout
} from "../controllers/auth.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";
import { loginValidator } from "../validators/auth.validator.js";
import validateRequest from "../middlewares/validate.middleware.js";

// Create an Express router for authentication endpoints.
const router = express.Router();

// Public login API with request validation.
router.post("/login", loginValidator, validateRequest, login);

// Protected API to get the current user's profile.
router.get("/me", authenticate, getMe);

// Protected logout API.
router.post("/logout", authenticate, logout);

// Export the authentication router.
export default router;