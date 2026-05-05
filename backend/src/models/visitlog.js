import db from '../config/db_sqlite.js';

class VisitLog {
  static async create(data) {
    const { migrant_id, facility_name, visit_date } = data;
    const stmt = db.prepare('INSERT INTO visit_logs (migrant_id, facility_name, visit_date) VALUES (?, ?, ?)');
    const result = stmt.run(migrant_id, facility_name, visit_date);
    return result.lastInsertRowid;
  }

  static async findByMigrantId(migrant_id) {
    const stmt = db.prepare('SELECT * FROM visit_logs WHERE migrant_id = ? ORDER BY visit_date DESC');
    return stmt.all(migrant_id);
  }

  static async findAll() {
    const stmt = db.prepare('SELECT vl.*, m.name as migrant_name FROM visit_logs vl JOIN migrants m ON vl.migrant_id = m.id ORDER BY vl.visit_date DESC');
    return stmt.all();
  }
}

export default VisitLog;
