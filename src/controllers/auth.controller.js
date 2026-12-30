import asyncHandler from "../utils/asyncHandler.js";
import { loginUser, getCurrentUser } from "../services/auth.service.js";

// Handle the user login API.
export const login = asyncHandler(async (req, res) => {

  // Read email and password from the request body.
  const { email, password } = req.body;

  // Call the authentication service.
  const result = await loginUser(email, password);

  // Send the access token and user details.
  res.status(200).json({
    success: true,
    message: "Login successful",
    data: result
  });
});

// Return the currently authenticated user's information.
export const getMe = asyncHandler(async (req, res) => {

  // Get the user ID from the authenticated request.
  const user = await getCurrentUser(req.user._id);

  // Return the user profile.
  res.status(200).json({
    success: true,
    data: user
  });
});

// Logout endpoint for the current access-token implementation.
export const logout = asyncHandler(async (req, res) => {

  // Explain that the client should discard its access token.
  res.status(200).json({
    success: true,
    message: "Logout successful. Please discard your access token."
  });
});