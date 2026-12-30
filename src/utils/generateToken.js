import jwt from "jsonwebtoken";

// Generate a signed JWT access token for the authenticated user.
const generateToken = (user) => {

  // Create the token payload with user ID and role.
  const payload = {
    id: user._id,
    role: user.role
  };

  // Sign the payload using the secret key and expiry configuration.
  return jwt.sign(
    payload,
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "1h"
    }
  );
};

// Export the token generation function.
export default generateToken;