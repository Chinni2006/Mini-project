import User from '../models/user.js';

export const authenticate = async (req, res, next) => {
  // Simple authentication middleware
  // Extract user info from headers
  const userId = req.headers['x-user-id'];
  const userRole = req.headers['x-user-role'];
  const userDistrict = req.headers['x-user-district'];
  
  if (userId && userRole) {
    // Attach user info to request
    req.user = {
      id: parseInt(userId),
      role: userRole,
      district: userDistrict
    };
    
    // Optionally fetch full user details
    try {
      const fullUser = await User.findById(parseInt(userId));
      if (fullUser) {
        req.user = {
          id: fullUser.id,
          name: fullUser.name,
          email: fullUser.email,
          role: fullUser.role,
          state: fullUser.state,
          district: fullUser.district
        };
      }
    } catch (error) {
      console.error('Error fetching user:', error);
    }
  }
  
  next();
};
