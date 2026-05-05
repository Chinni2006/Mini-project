import db from './src/config/db_sqlite.js';

console.log('Clearing all data from database...');

try {
  // Delete all data from tables
  db.prepare('DELETE FROM visit_logs').run();
  console.log('✓ Cleared visit_logs table');
  
  db.prepare('DELETE FROM health_records').run();
  console.log('✓ Cleared health_records table');
  
  db.prepare('DELETE FROM migrants').run();
  console.log('✓ Cleared migrants table');
  
  db.prepare('DELETE FROM users').run();
  console.log('✓ Cleared users table');

  console.log('\n✅ All data cleared successfully!');
  console.log('You can now register new users with the updated system.');
} catch (error) {
  console.error('❌ Failed to clear data:', error);
  process.exit(1);
}
