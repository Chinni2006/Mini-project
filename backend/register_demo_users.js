// Script to register demo users
// Run this after starting the backend server: node register_demo_users.js

const API_URL = 'http://localhost:5000/api/auth/register';

const demoUsers = [
  {
    name: 'Admin User',
    email: 'admin@health.gov.in',
    password: 'admin123',
    role: 'admin'
  }
];

async function registerUser(user) {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(user)
    });

    const data = await response.json();
    
    if (response.ok) {
      console.log(`✓ Successfully registered: ${user.email}`);
    } else {
      console.log(`✗ Failed to register ${user.email}: ${data.error}`);
    }
  } catch (error) {
    console.error(`✗ Error registering ${user.email}:`, error.message);
  }
}

async function registerAllUsers() {
  console.log('Registering demo users...\n');
  
  for (const user of demoUsers) {
    await registerUser(user);
  }
  
  console.log('\nDemo user registration complete!');
  console.log('\nYou can now login with:');
  console.log('- admin@health.gov.in / admin123');
  console.log('- worker@health.gov.in / worker123');
}

// Check if backend is running
fetch('http://localhost:5000')
  .then(() => {
    registerAllUsers();
  })
  .catch(() => {
    console.error('Error: Backend server is not running!');
    console.error('Please start the backend server first: npm start');
    process.exit(1);
  });
