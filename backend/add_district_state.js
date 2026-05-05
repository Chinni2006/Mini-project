import db from './src/config/db_sqlite.js';

console.log('Adding state and district columns to users and migrants tables...');

try {
  // Check if columns already exist in users table
  const userColumns = db.prepare('PRAGMA table_info(users)').all();
  const userColumnNames = userColumns.map(col => col.name);
  
  if (!userColumnNames.includes('state')) {
    db.prepare('ALTER TABLE users ADD COLUMN state VARCHAR(100)').run();
    console.log('✓ Added state column to users table');
  } else {
    console.log('✓ State column already exists in users table');
  }
  
  if (!userColumnNames.includes('district')) {
    db.prepare('ALTER TABLE users ADD COLUMN district VARCHAR(100)').run();
    console.log('✓ Added district column to users table');
  } else {
    console.log('✓ District column already exists in users table');
  }

  // Check if columns already exist in migrants table
  const migrantColumns = db.prepare('PRAGMA table_info(migrants)').all();
  const migrantColumnNames = migrantColumns.map(col => col.name);
  
  if (!migrantColumnNames.includes('state')) {
    db.prepare('ALTER TABLE migrants ADD COLUMN state VARCHAR(100)').run();
    console.log('✓ Added state column to migrants table');
  } else {
    console.log('✓ State column already exists in migrants table');
  }
  
  if (!migrantColumnNames.includes('district')) {
    db.prepare('ALTER TABLE migrants ADD COLUMN district VARCHAR(100)').run();
    console.log('✓ Added district column to migrants table');
  } else {
    console.log('✓ District column already exists in migrants table');
  }

  console.log('\n✅ Migration completed successfully!');
} catch (error) {
  console.error('❌ Migration failed:', error);
  process.exit(1);
}
