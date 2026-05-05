import Database from 'better-sqlite3';
import bcrypt from 'bcrypt';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const dbPath = join(__dirname, 'database.sqlite');
const db = new Database(dbPath);

console.log('🔄 Setting up demo users...\n');

const demoUsers = [
  {
    name: 'Admin User',
    email: 'admin@test.com',
    password: 'admin123',
    role: 'admin',
    fatherName: 'Admin Father',
    dateOfBirth: '1980-01-01',
    bloodGroup: 'O+',
    phoneNumber: '9999999999',
    address: 'Admin Address',
    aadharNumber: '999999999999',
    state: 'Kerala',
    district: 'Thiruvananthapuram'
  },
  {
    name: 'Dr. John Smith',
    email: 'doctor@test.com',
    password: 'doctor123',
    role: 'doctor',
    fatherName: 'Smith Senior',
    dateOfBirth: '1985-05-15',
    bloodGroup: 'A+',
    phoneNumber: '8888888888',
    address: 'Doctor Address',
    aadharNumber: '888888888888',
    state: 'Kerala',
    district: 'Ernakulam'
  },
  {
    name: 'Migrant Worker',
    email: 'migrant@test.com',
    password: 'migrant123',
    role: 'migrant_worker',
    fatherName: 'Migrant Father',
    dateOfBirth: '1995-07-10',
    bloodGroup: 'AB+',
    phoneNumber: '6666666666',
    address: 'Migrant Address',
    aadharNumber: '666666666666',
    state: 'Kerala',
    district: 'Kottayam'
  }
];

async function setupUsers() {
  for (const user of demoUsers) {
    try {
      // Check if user already exists
      const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(user.email);
      
      if (existing) {
        console.log(`⏭️  ${user.role}: ${user.email} (already exists)`);
        continue;
      }
      
      // Hash password
      const hashedPassword = await bcrypt.hash(user.password, 10);
      
      // Insert user
      const stmt = db.prepare(`
        INSERT INTO users (name, father_name, date_of_birth, blood_group, phone_number, address, aadhar_number, state, district, email, password_hash, role)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      
      stmt.run(
        user.name,
        user.fatherName,
        user.dateOfBirth,
        user.bloodGroup,
        user.phoneNumber,
        user.address,
        user.aadharNumber,
        user.state,
        user.district,
        user.email,
        hashedPassword,
        user.role
      );
      
      console.log(`✅ ${user.role}: ${user.email} / ${user.password}`);
    } catch (error) {
      console.error(`❌ Failed to create ${user.email}:`, error.message);
    }
  }
  
  console.log('\n✅ Demo users setup complete!');
  console.log('\nYou can now login with:');
  console.log('  Admin: admin@test.com / admin123');
  console.log('  Doctor: doctor@test.com / doctor123');
  console.log('  Migrant: migrant@test.com / migrant123');
}

setupUsers()
  .then(() => db.close())
  .catch(err => {
    console.error('Error:', err);
    db.close();
  });
