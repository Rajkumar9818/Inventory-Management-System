// Wrap an async controller and forward errors to Express error middleware.
const asyncHandler = (controller) => {
  return (req, res, next) => {
    // Execute the controller and forward any rejected promise.
    Promise.resolve(controller(req, res, next)).catch(next);
  };
};

// Export the reusable async handler.
export default asyncHandler;