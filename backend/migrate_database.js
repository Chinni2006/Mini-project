import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const dbPath = join(__dirname, 'database.sqlite');
const db = new Database(dbPath);

console.log('🔄 Starting database migration...');

try {
  // Check current schema
  const columns = db.prepare('PRAGMA table_info(users)').all();
  const columnNames = columns.map(col => col.name);
  
  console.log('Current columns:', columnNames);
  
  // Add missing columns if they don't exist
  const columnsToAdd = [
    { name: 'father_name', type: 'TEXT' },
    { name: 'date_of_birth', type: 'DATE' },
    { name: 'blood_group', type: 'TEXT' },
    { name: 'phone_number', type: 'TEXT' },
    { name: 'address', type: 'TEXT' },
    { name: 'aadhar_number', type: 'TEXT' }
  ];
  
  for (const column of columnsToAdd) {
    if (!columnNames.includes(column.name)) {
      console.log(`Adding column: ${column.name}`);
      db.exec(`ALTER TABLE users ADD COLUMN ${column.name} ${column.type}`);
    } else {
      console.log(`Column ${column.name} already exists`);
    }
  }
  
  console.log('✅ Database migration completed successfully!');
  
  // Show updated schema
  const updatedColumns = db.prepare('PRAGMA table_info(users)').all();
  console.log('\nUpdated schema:');
  updatedColumns.forEach(col => {
    console.log(`  - ${col.name} (${col.type})`);
  });
  
} catch (error) {
  console.error('❌ Migration failed:', error.message);
} finally {
  db.close();
}
