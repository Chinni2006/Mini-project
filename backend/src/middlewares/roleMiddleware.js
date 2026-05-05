export const requireRole = (roles) => {
  return (req, res, next) => {
    // Simple role-based access control
    // In a real application, you would check user role from JWT
    // For this mini project, we're keeping it simple
    next();
  };
};
