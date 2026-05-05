import db from '../config/db_sqlite.js';

export const getAllUsers = async (req, res) => {
  try {
    const stmt = db.prepare(`
      SELECT id, name, father_name, date_of_birth, blood_group, phone_number, 
             address, aadhar_number, email, role, created_at 
      FROM users 
      ORDER BY created_at DESC
    `);
    const users = stmt.all();
    
    res.json({
      success: true,
      users: users
    });
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};

export const getUsersByRole = async (req, res) => {
  try {
    const { role } = req.params;
    
    const stmt = db.prepare(`
      SELECT id, name, father_name, date_of_birth, blood_group, phone_number, 
             address, aadhar_number, email, role, created_at 
      FROM users 
      WHERE role = ?
      ORDER BY created_at DESC
    `);
    const users = stmt.all(role);
    
    res.json({
      success: true,
      users: users
    });
  } catch (error) {
    console.error('Get users by role error:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};