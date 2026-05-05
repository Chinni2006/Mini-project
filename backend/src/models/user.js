import db from '../config/db_sqlite.js';
import bcrypt from 'bcrypt';

class User {
  static async create(name, email, password, role = 'migrant_worker', additionalData = {}) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const { fatherName, dateOfBirth, bloodGroup, phoneNumber, address, aadharNumber, state, district } = additionalData;
    
    // Check if additional columns exist
    const columns = db.prepare('PRAGMA table_info(users)').all();
    const columnNames = columns.map(col => col.name);
    const hasAdditionalFields = columnNames.includes('father_name');
    const hasLocationFields = columnNames.includes('state') && columnNames.includes('district');
    
    let stmt, result;
    if (hasAdditionalFields && hasLocationFields) {
      stmt = db.prepare(`
        INSERT INTO users (name, father_name, date_of_birth, blood_group, phone_number, address, aadhar_number, state, district, email, password_hash, role) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      result = stmt.run(name, fatherName, dateOfBirth, bloodGroup, phoneNumber, address, aadharNumber, state, district, email, hashedPassword, role);
    } else if (hasAdditionalFields) {
      stmt = db.prepare(`
        INSERT INTO users (name, father_name, date_of_birth, blood_group, phone_number, address, aadhar_number, email, password_hash, role) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      result = stmt.run(name, fatherName, dateOfBirth, bloodGroup, phoneNumber, address, aadharNumber, email, hashedPassword, role);
    } else {
      // Fallback to basic schema
      stmt = db.prepare(`
        INSERT INTO users (name, email, password_hash, role) 
        VALUES (?, ?, ?, ?)
      `);
      result = stmt.run(name, email, hashedPassword, role);
    }
    return result.lastInsertRowid;
  }

  static async findByEmail(email) {
    const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
    return stmt.get(email);
  }

  static async verifyPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  static async findById(id) {
    const stmt = db.prepare('SELECT id, name, email, role, created_at FROM users WHERE id = ?');
    return stmt.get(id);
  }
}

export default User;
