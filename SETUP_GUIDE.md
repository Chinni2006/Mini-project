# Complete Setup Guide

## Digital Health Record Management System for Migrant Workers

This guide will walk you through setting up and running the complete application.

---

## Prerequisites

Before you begin, ensure you have the following installed:

1. **Node.js** (v16 or higher)
   - Download from: https://nodejs.org/
   - Verify: `node --version`

2. **MySQL Server** (v8.0 or higher)
   - Download from: https://dev.mysql.com/downloads/mysql/
   - Verify: `mysql --version`

3. **Git** (optional, for cloning)
   - Download from: https://git-scm.com/

---

## Step 1: Database Setup

### 1.1 Start MySQL Server

**Windows:**
```cmd
net start MySQL80
```

**Mac/Linux:**
```bash
sudo systemctl start mysql
# or
sudo service mysql start
```

### 1.2 Login to MySQL

```cmd
mysql -u root -p
```
Enter your MySQL root password when prompted.

### 1.3 Create Database and Import Schema

**Option A: From MySQL prompt**
```sql
source database/schema.sql
```

**Option B: From command line**
```cmd
mysql -u root -p < database/schema.sql
```

### 1.4 Import Sample Data

```cmd
mysql -u root -p migrant_health_db < database/sample_data.sql
```

### 1.5 Verify Database Setup

```sql
USE migrant_health_db;
SHOW TABLES;
SELECT * FROM users;
SELECT * FROM migrants;
```

You should see 4 tables and sample data.

---

## Step 2: Backend Setup

### 2.1 Navigate to Backend Directory

```cmd
cd backend
```

### 2.2 Install Dependencies

```cmd
npm install
```

This will install:
- express
- mysql2
- bcrypt
- dotenv
- cors

### 2.3 Create Environment File

Copy the example file:
```cmd
copy ..\\.env.example .env
```

Edit `.env` file with your MySQL credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=migrant_health_db
PORT=5000
```

**Important**: Replace `your_mysql_password_here` with your actual MySQL root password!

### 2.4 Start Backend Server

```cmd
npm start
```

You should see:
```
Server running on http://localhost:5000
```

### 2.5 Test Backend

Open browser and go to: http://localhost:5000

You should see:
```json
{"message":"Digital Health Record Management System API"}
```

**Keep this terminal window open!**

---

## Step 3: Frontend Setup

### 3.1 Open New Terminal

Open a **new** terminal window (keep backend running in the first one).

### 3.2 Navigate to Frontend Directory

```cmd
cd frontend
```

### 3.3 Install Dependencies

```cmd
npm install
```

This will install:
- react
- react-dom
- vite
- @vitejs/plugin-react

### 3.4 Start Frontend Development Server

```cmd
npm run dev
```

You should see:
```
  VITE v5.0.8  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

---

## Step 4: Access the Application

### 4.1 Open Browser

Navigate to: **http://localhost:5173**

### 4.2 Login

Use one of these demo accounts:

**Admin Account:**
- Email: `admin@health.gov.in`
- Password: `admin123`

**Health Worker Account:**
- Email: `worker@health.gov.in`
- Password: `worker123`

---

## Step 5: Test the Application

### 5.1 Register a New Migrant

1. Fill in the "Register New Migrant" form:
   - Name: John Doe
   - Age: 30
   - Gender: Male
   - Native State: Bihar
   - Language: Hindi
   - Contact: 9876543210
   - Unique ID: TEST001

2. Click "Register Migrant"
3. You should see success message
4. Migrant appears in the list below

### 5.2 Add a Health Record

1. Click on the migrant you just created (it will highlight in blue)
2. Fill in the "Add Health Record" form:
   - Disease: Malaria
   - Diagnosis Date: Select today's date
   - Treatment: Artemisinin-based combination therapy
   - Follow-up Date: Select a future date
   - Notes: Patient responding well

3. Click "Add Health Record"
4. Record appears in the list below

### 5.3 Check Analytics

Look at the analytics cards at the top right:
- Total Migrants should show the count
- Health Records should show the count
- Top Diseases list should show diseases with counts

---

## Troubleshooting

### Problem: Backend won't start

**Error: "Cannot find module"**
- Solution: Run `npm install` in backend directory

**Error: "EADDRINUSE: address already in use"**
- Solution: Port 5000 is already in use
- Kill the process or change PORT in .env file

**Error: "Access denied for user"**
- Solution: Check MySQL credentials in .env file
- Verify MySQL is running

### Problem: Frontend won't start

**Error: "Cannot find module"**
- Solution: Run `npm install` in frontend directory

**Error: "Port 5173 is in use"**
- Solution: Kill the process or change port in vite.config.js

### Problem: Cannot login

**Error: "Failed to connect to server"**
- Solution: Ensure backend is running on port 5000
- Check browser console (F12) for errors

**Error: "Invalid credentials"**
- Solution: Use correct demo credentials
- Or register new user via API

### Problem: Database connection fails

**Error: "ER_ACCESS_DENIED_ERROR"**
- Solution: Check DB_USER and DB_PASSWORD in .env
- Verify MySQL user has permissions

**Error: "ER_BAD_DB_ERROR"**
- Solution: Database doesn't exist
- Run schema.sql to create it

### Problem: CORS errors

**Error: "CORS policy: No 'Access-Control-Allow-Origin'"**
- Solution: Ensure backend has CORS enabled
- Check backend/src/app.js has `app.use(cors())`

---

## Project Structure

```
digital-health-record-migrants/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db_config.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── migrantController.js
│   │   │   ├── recordController.js
│   │   │   └── analyticsController.js
│   │   ├── models/
│   │   │   ├── user.js
│   │   │   ├── migrant.js
│   │   │   ├── healthrecords.js
│   │   │   └── visitlog.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── migrantRoutes.js
│   │   │   ├── recordRoutes.js
│   │   │   └── analyticsRoutes.js
│   │   ├── middlewares/
│   │   │   ├── authMiddleware.js
│   │   │   └── roleMiddleware.js
│   │   ├── utils/
│   │   │   ├── validation.js
│   │   │   └── sdgIndicators.js
│   │   └── app.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── MigrantForm.jsx
│   │   │   ├── HealthRecordForm.jsx
│   │   │   └── AnalyticsCard.jsx
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   └── main.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── database/
│   ├── schema.sql
│   └── sample_data.sql
├── docs/
│   ├── 01_problem_statement.md
│   ├── 02_literature_survey.md
│   ├── 03_sdg_mapping.md
│   ├── 04_system_design.md
│   ├── 05_user_manual.md
│   └── 06_test_cases.md
├── .env.example
├── README.md
└── SETUP_GUIDE.md (this file)
```

---

## Stopping the Application

### Stop Frontend
- Press `Ctrl + C` in the frontend terminal
- Type `Y` when asked to confirm

### Stop Backend
- Press `Ctrl + C` in the backend terminal
- Type `Y` when asked to confirm

### Stop MySQL (optional)
```cmd
net stop MySQL80
```

---

## Next Steps

1. **Read the User Manual**: See `docs/05_user_manual.md`
2. **Review Test Cases**: See `docs/06_test_cases.md`
3. **Understand SDG Mapping**: See `docs/03_sdg_mapping.md`
4. **Explore System Design**: See `docs/04_system_design.md`

---

## Quick Reference

### Backend Commands
```cmd
cd backend
npm install          # Install dependencies
npm start           # Start server
```

### Frontend Commands
```cmd
cd frontend
npm install          # Install dependencies
npm run dev         # Start dev server
npm run build       # Build for production
```

### Database Commands
```sql
USE migrant_health_db;
SHOW TABLES;
SELECT * FROM migrants;
SELECT * FROM health_records;
SELECT * FROM users;
```

### API Endpoints
- POST `/api/auth/register` - Register user
- POST `/api/auth/login` - Login
- GET `/api/migrants` - Get all migrants
- POST `/api/migrants` - Create migrant
- GET `/api/migrants/:id` - Get migrant by ID
- POST `/api/records` - Create health record
- GET `/api/records/migrant/:id` - Get migrant's records
- GET `/api/analytics` - Get analytics

---

## Support

If you encounter issues:
1. Check this guide's troubleshooting section
2. Review error messages in terminal
3. Check browser console (F12) for frontend errors
4. Verify all prerequisites are installed
5. Ensure MySQL is running and accessible

---

## Success Checklist

- [ ] MySQL installed and running
- [ ] Database created and schema imported
- [ ] Sample data imported
- [ ] Backend dependencies installed
- [ ] Backend .env file configured
- [ ] Backend server running on port 5000
- [ ] Frontend dependencies installed
- [ ] Frontend server running on port 5173
- [ ] Can access login page in browser
- [ ] Can login with demo credentials
- [ ] Can register new migrant
- [ ] Can add health records
- [ ] Analytics display correctly

**If all items are checked, your setup is complete! 🎉**
