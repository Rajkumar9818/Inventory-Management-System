import jwt from "jsonwebtoken";
import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";

// Verify the JWT and identify the logged-in user.
export const authenticate = asyncHandler(async (req, res, next) => {

  // Read the Authorization header from the incoming request.
  const authHeader = req.headers.authorization;

  // Reject requests without a Bearer token.
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new ApiError(401, "Authentication token is required");
  }

  // Extract the JWT string from the Authorization header.
  const token = authHeader.split(" ")[1];

  // Verify the token signature and expiry.
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  // Find the user in MongoDB using the ID from the JWT.
  const user = await User.findById(decoded.id);

  // Reject requests if the user no longer exists.
  if (!user) {
    throw new ApiError(401, "User account not found");
  }

  // Reject requests if the administrator has deactivated the account.
  if (!user.isActive) {
    throw new ApiError(403, "Your account is inactive");
  }

  // Attach the authenticated user to the request.
  req.user = user;

  // Continue to the next middleware or controller.
  next();
});