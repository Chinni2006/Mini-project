import db from '../config/db_sqlite.js';

class HealthRecord {
  static async create(data) {
    const { migrant_id, disease, diagnosis_date, treatment, follow_up_date, notes } = data;
    const stmt = db.prepare('INSERT INTO health_records (migrant_id, disease, diagnosis_date, treatment, follow_up_date, notes) VALUES (?, ?, ?, ?, ?, ?)');
    const result = stmt.run(migrant_id, disease, diagnosis_date, treatment, follow_up_date, notes);
    return result.lastInsertRowid;
  }

  static async findByMigrantId(migrant_id) {
    const stmt = db.prepare('SELECT * FROM health_records WHERE migrant_id = ? ORDER BY diagnosis_date DESC');
    return stmt.all(migrant_id);
  }

  static async findAll() {
    const stmt = db.prepare('SELECT hr.*, m.name as migrant_name FROM health_records hr JOIN migrants m ON hr.migrant_id = m.id ORDER BY hr.created_at DESC');
    return stmt.all();
  }

  static async count() {
    const stmt = db.prepare('SELECT COUNT(*) as total FROM health_records');
    const result = stmt.get();
    return result.total;
  }

  static async getTopDiseases(limit = 10) {
    const stmt = db.prepare('SELECT disease, COUNT(*) as count FROM health_records GROUP BY disease ORDER BY count DESC LIMIT ?');
    return stmt.all(limit);
  }
}

export default HealthRecord;
