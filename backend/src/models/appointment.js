import db from '../config/db_sqlite.js';

class Appointment {
  static async create(appointmentData) {
    const { patient_id, patient_name, doctor_id, doctor_name, appointment_date, appointment_time, reason, notes } = appointmentData;
    
    const stmt = db.prepare(`
      INSERT INTO appointments (patient_id, patient_name, doctor_id, doctor_name, appointment_date, appointment_time, reason, notes, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending')
    `);
    
    const result = stmt.run(patient_id, patient_name, doctor_id, doctor_name, appointment_date, appointment_time, reason, notes);
    return result.lastInsertRowid;
  }

  static async findByPatient(patientId) {
    const stmt = db.prepare('SELECT * FROM appointments WHERE patient_id = ? ORDER BY appointment_date DESC, appointment_time DESC');
    return stmt.all(patientId);
  }

  static async findByDoctor(doctorId) {
    const stmt = db.prepare('SELECT * FROM appointments WHERE doctor_id = ? ORDER BY appointment_date DESC, appointment_time DESC');
    return stmt.all(doctorId);
  }

  static async findAll() {
    const stmt = db.prepare('SELECT * FROM appointments ORDER BY appointment_date DESC, appointment_time DESC');
    return stmt.all();
  }

  static async updateStatus(id, status) {
    const stmt = db.prepare('UPDATE appointments SET status = ? WHERE id = ?');
    stmt.run(status, id);
  }

  static async delete(id) {
    const stmt = db.prepare('DELETE FROM appointments WHERE id = ?');
    stmt.run(id);
  }

  static async findById(id) {
    const stmt = db.prepare('SELECT * FROM appointments WHERE id = ?');
    return stmt.get(id);
  }
}

export default Appointment;
