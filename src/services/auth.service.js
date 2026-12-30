import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import generateToken from "../utils/generateToken.js";

// Authenticate a user and generate an access token.
export const loginUser = async (email, password) => {

  // Find the user by email and explicitly include the password hash.
  const user = await User.findOne({ email }).select("+password");

  // Reject the login if the email does not exist.
  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }

  // Prevent inactive users from logging in.
  if (!user.isActive) {
    throw new ApiError(403, "Your account is inactive");
  }

  // Compare the entered password with the stored bcrypt hash.
  const isPasswordValid = await user.comparePassword(password);

  // Reject the login if the passwords do not match.
  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid email or password");
  }

  // Generate a JWT access token for the authenticated user.
  const token = generateToken(user);

  // Return safe user details and the access token.
  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  };
};

// Get the current authenticated user's profile.
export const getCurrentUser = async (userId) => {

  // Find the user without retrieving the password hash.
  const user = await User.findById(userId);

  // Reject the request if the account does not exist.
  if (!user) {
    throw new ApiError(404, "User not found");
  }

  // Return the user's public profile.
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    isActive: user.isActive
  };
};