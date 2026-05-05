import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Create database file in backend folder
const dbPath = join(__dirname, '..', '..', 'database.sqlite');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    father_name TEXT,
    date_of_birth DATE,
    blood_group TEXT,
    phone_number TEXT,
    address TEXT,
    aadhar_number TEXT UNIQUE,
    state TEXT,
    district TEXT,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT DEFAULT 'migrant_worker' CHECK(role IN ('admin', 'doctor', 'migrant_worker')),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS migrants (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    age INTEGER NOT NULL,
    gender TEXT NOT NULL CHECK(gender IN ('Male', 'Female', 'Other')),
    native_state TEXT NOT NULL,
    language TEXT,
    contact TEXT,
    state TEXT,
    district TEXT,
    unique_id TEXT UNIQUE NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS health_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    migrant_id INTEGER NOT NULL,
    disease TEXT NOT NULL,
    diagnosis_date DATE NOT NULL,
    treatment TEXT,
    follow_up_date DATE,
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (migrant_id) REFERENCES migrants(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS visit_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    migrant_id INTEGER NOT NULL,
    facility_name TEXT,
    visit_date DATE NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (migrant_id) REFERENCES migrants(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS appointments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    patient_id INTEGER NOT NULL,
    patient_name TEXT NOT NULL,
    doctor_id INTEGER,
    doctor_name TEXT,
    appointment_date DATE NOT NULL,
    appointment_time TEXT NOT NULL,
    reason TEXT NOT NULL,
    notes TEXT,
    status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'confirmed', 'completed', 'cancelled')),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES users(id) ON DELETE SET NULL
  );

  CREATE INDEX IF NOT EXISTS idx_migrant_unique_id ON migrants(unique_id);
  CREATE INDEX IF NOT EXISTS idx_health_records_migrant ON health_records(migrant_id);
  CREATE INDEX IF NOT EXISTS idx_visit_logs_migrant ON visit_logs(migrant_id);
  CREATE INDEX IF NOT EXISTS idx_appointments_patient ON appointments(patient_id);
  CREATE INDEX IF NOT EXISTS idx_appointments_doctor ON appointments(doctor_id);
`);

// Insert sample data if tables are empty
const migrantCount = db.prepare('SELECT COUNT(*) as count FROM migrants').get();
if (migrantCount.count === 0) {
  const insertMigrant = db.prepare(`
    INSERT INTO migrants (name, age, gender, native_state, language, contact, unique_id)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const migrants = [
    ['Rajesh Kumar', 32, 'Male', 'Bihar', 'Hindi', '9876543210', 'MIG001'],
    ['Suresh Yadav', 28, 'Male', 'Uttar Pradesh', 'Hindi', '9876543211', 'MIG002'],
    ['Ramesh Mandal', 35, 'Male', 'West Bengal', 'Bengali', '9876543212', 'MIG003'],
    ['Prakash Singh', 40, 'Male', 'Jharkhand', 'Hindi', '9876543213', 'MIG004'],
    ['Dinesh Sharma', 29, 'Male', 'Madhya Pradesh', 'Hindi', '9876543214', 'MIG005']
  ];

  const insertMany = db.transaction((migrants) => {
    for (const migrant of migrants) {
      insertMigrant.run(...migrant);
    }
  });

  insertMany(migrants);

  // Insert sample health records
  const insertRecord = db.prepare(`
    INSERT INTO health_records (migrant_id, disease, diagnosis_date, treatment, follow_up_date, notes)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  const records = [
    [1, 'Tuberculosis', '2024-01-15', 'DOT therapy initiated, Rifampicin + Isoniazid', '2024-02-15', 'Patient responding well to treatment'],
    [1, 'Malaria', '2024-03-10', 'Artemisinin-based combination therapy', '2024-03-20', 'Fever subsided after 3 days'],
    [2, 'Dengue Fever', '2024-02-20', 'Supportive care, fluid management', '2024-03-05', 'Platelet count improving'],
    [3, 'Typhoid', '2024-01-25', 'Azithromycin 500mg for 7 days', '2024-02-10', 'Complete recovery'],
    [4, 'Skin Infection', '2024-03-01', 'Topical antibiotics, oral antibiotics', '2024-03-15', 'Infection clearing'],
    [5, 'Respiratory Infection', '2024-02-15', 'Amoxicillin, rest advised', '2024-03-01', 'Symptoms resolved']
  ];

  const insertManyRecords = db.transaction((records) => {
    for (const record of records) {
      insertRecord.run(...record);
    }
  });

  insertManyRecords(records);

  console.log('✅ Sample data inserted into SQLite database');
}

export default db;
