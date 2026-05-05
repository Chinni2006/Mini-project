# Digital Health Record Management System for Migrant Workers

## Project Overview

This web application addresses the critical need for comprehensive health record management for migrant workers in Kerala, supporting **SDG 3 (Good Health and Well-Being)** and **SDG 10 (Reduced Inequalities)**. The system enables health workers to register migrants, maintain health records, and track disease patterns to enhance public health surveillance.

## Tech Stack

**Backend:**
- Node.js with Express
- MySQL (mysql2/promise)
- bcrypt for password hashing
- ES Modules syntax

**Frontend:**
- React (Vite)
- Fetch API
- Simple CSS

**Database:**
- MySQL 8.0+

## Features

- User authentication (admin/health_worker roles)
- Migrant registration with demographic details
- Health record management
- Visit logging
- Analytics dashboard (migrants count, disease patterns)
- SDG-aligned reporting

## Setup Instructions

### 1. Prerequisites

- Node.js (v16 or higher)
- MySQL Server (v8.0 or higher)
- npm or yarn

### 2. Database Setup

**Windows Command Prompt:**
```cmd
mysql -u root -p < database/schema.sql
mysql -u root -p migrant_health_db < database/sample_data.sql
```

**Or from MySQL prompt:**
```sql
source database/schema.sql
source database/sample_data.sql
```

### 3. Backend Setup

```cmd
cd backend
npm install
```

Create `.env` file in backend folder:
```cmd
copy ..\.env.example .env
```

Edit `.env` with your MySQL credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=migrant_health_db
PORT=5000
```

Start backend server:
```cmd
npm start
```

Backend will run on http://localhost:5000

### 4. Register Demo Users

**Open a new terminal** and run:
```cmd
cd backend
node register_demo_users.js
```

This will create the demo accounts for testing.

### 5. Frontend Setup

**Open a new terminal** (keep backend running):
```cmd
cd frontend
npm install
npm run dev
```

Frontend will run on http://localhost:5173

### 6. Access the Application

1. Open browser: **http://localhost:5173**
2. Login with demo credentials:
   - **Admin:** admin@health.gov.in / admin123
   - **Health Worker:** worker@health.gov.in / worker123

## Quick Start Commands

**Terminal 1 (Backend):**
```cmd
cd backend
npm install
npm start
```

**Terminal 2 (Register Users - run once):**
```cmd
cd backend
node register_demo_users.js
```

**Terminal 3 (Frontend):**
```cmd
cd frontend
npm install
npm run dev
```

Then open: http://localhost:5173

## Project Structure

```
digital-health-record-migrants/
├── backend/          # Express API server
├── frontend/         # React application
├── database/         # SQL schema and sample data
├── docs/            # Documentation files
└── README.md        # This file
```

## API Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/migrants` - Get all migrants
- `POST /api/migrants` - Create new migrant
- `GET /api/migrants/:id` - Get migrant details
- `POST /api/records` - Create health record
- `GET /api/records/migrant/:migrantId` - Get migrant's records
- `GET /api/analytics` - Get system analytics

## SDG Alignment

This project contributes to:
- **SDG 3.3:** Combat communicable diseases
- **SDG 3.8:** Universal health coverage
- **SDG 10.2:** Social, economic and political inclusion

## License

Educational/Academic Project
