import ApiError from "../utils/ApiError.js";

// Restrict an API to the specified user roles.
const authorizeRoles = (...allowedRoles) => {

  // Return an Express middleware function.
  return (req, res, next) => {

    // Ensure authentication middleware has populated req.user.
    if (!req.user) {
      return next(new ApiError(401, "Please login first"));
    }

    // Check whether the user's role is allowed.
    if (!allowedRoles.includes(req.user.role)) {
      return next(new ApiError(403, "You do not have permission"));
    }

    // Allow the request to continue.
    next();
  };
};

// Export the role authorization middleware.
export default authorizeRoles;