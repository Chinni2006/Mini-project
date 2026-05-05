import db from '../config/db_sqlite.js';

class Migrant {
  static async create(data) {
    const { name, age, gender, native_state, language, contact, unique_id, state, district } = data;
    
    // Check if state and district columns exist
    const columns = db.prepare('PRAGMA table_info(migrants)').all();
    const columnNames = columns.map(col => col.name);
    const hasLocationFields = columnNames.includes('state') && columnNames.includes('district');
    
    let stmt, result;
    if (hasLocationFields) {
      stmt = db.prepare('INSERT INTO migrants (name, age, gender, native_state, language, contact, unique_id, state, district) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
      result = stmt.run(name, age, gender, native_state, language, contact, unique_id, state, district);
    } else {
      stmt = db.prepare('INSERT INTO migrants (name, age, gender, native_state, language, contact, unique_id) VALUES (?, ?, ?, ?, ?, ?, ?)');
      result = stmt.run(name, age, gender, native_state, language, contact, unique_id);
    }
    return result.lastInsertRowid;
  }

  static async findAll() {
    const stmt = db.prepare('SELECT * FROM migrants ORDER BY created_at DESC');
    return stmt.all();
  }

  static async findByDistrict(district) {
    const stmt = db.prepare('SELECT * FROM migrants WHERE district = ? ORDER BY created_at DESC');
    return stmt.all(district);
  }

  static async findById(id) {
    const stmt = db.prepare('SELECT * FROM migrants WHERE id = ?');
    return stmt.get(id);
  }

  static async findByUniqueId(unique_id) {
    const stmt = db.prepare('SELECT * FROM migrants WHERE unique_id = ?');
    return stmt.get(unique_id);
  }

  static async count() {
    const stmt = db.prepare('SELECT COUNT(*) as total FROM migrants');
    const result = stmt.get();
    return result.total;
  }
}

export default Migrant;
