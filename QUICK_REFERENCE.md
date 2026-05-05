# Quick Reference Card

## 🚀 Quick Start (3 Steps)

### 1. Database Setup
```cmd
mysql -u root -p < database/schema.sql
mysql -u root -p migrant_health_db < database/sample_data.sql
```

### 2. Backend (Terminal 1)
```cmd
cd backend
npm install
copy ..\.env.example .env
REM Edit .env with MySQL password
npm start
```

### 3. Register Users (Terminal 2)
```cmd
cd backend
node register_demo_users.js
```

### 4. Frontend (Terminal 3)
```cmd
cd frontend
npm install
npm run dev
```

### 5. Access
**URL**: http://localhost:5173
**Login**: admin@health.gov.in / admin123

---

## 📡 API Endpoints

### Authentication
```
POST /api/auth/register
POST /api/auth/login
```

### Migrants
```
GET  /api/migrants
POST /api/migrants
GET  /api/migrants/:id
```

### Health Records
```
POST /api/records
GET  /api/records
GET  /api/records/migrant/:migrantId
```

### Analytics
```
GET  /api/analytics
```

---

## 🗄️ Database Tables

### users
- id, name, email, password_hash, role, created_at

### migrants
- id, name, age, gender, native_state, language, contact, unique_id, created_at

### health_records
- id, migrant_id (FK), disease, diagnosis_date, treatment, follow_up_date, notes, created_at

### visit_logs
- id, migrant_id (FK), facility_name, visit_date, created_at

---

## 🎨 Frontend Components

```
App
├── LoginPage
└── Dashboard
    ├── Navbar
    ├── MigrantForm
    ├── HealthRecordForm
    └── AnalyticsCard
```

---

## 🔑 Demo Credentials

**Admin**
- Email: admin@health.gov.in
- Password: admin123
- Role: admin

**Health Worker**
- Email: worker@health.gov.in
- Password: worker123
- Role: health_worker

---

## 🛠️ Common Commands

### Backend
```cmd
npm install          # Install dependencies
npm start           # Start server (port 5000)
node register_demo_users.js  # Register demo users
```

### Frontend
```cmd
npm install          # Install dependencies
npm run dev         # Start dev server (port 5173)
npm run build       # Build for production
```

### Database
```sql
USE migrant_health_db;
SHOW TABLES;
SELECT * FROM migrants;
SELECT * FROM health_records;
SELECT * FROM users;
```

---

## 📁 Project Structure

```
digital-health-record-migrants/
├── backend/          # Node.js + Express API
├── frontend/         # React + Vite UI
├── database/         # MySQL schema & data
├── docs/            # Documentation
├── README.md        # Project overview
├── SETUP_GUIDE.md   # Detailed setup
└── .env.example     # Config template
```

---

## 🐛 Troubleshooting

### Backend won't start
- Check MySQL is running
- Verify .env credentials
- Run `npm install`

### Frontend won't start
- Run `npm install`
- Check port 5173 is free

### Cannot login
- Register demo users first
- Check backend is running
- Verify credentials

### Database errors
- Check MySQL is running
- Verify database exists
- Check .env configuration

---

## 📊 Tech Stack

**Backend**: Node.js, Express, MySQL, bcrypt
**Frontend**: React, Vite, Fetch API
**Database**: MySQL 8.0+
**Style**: Vanilla CSS

---

## 🎯 SDG Alignment

**SDG 3**: Good Health and Well-Being
- Target 3.3: Combat communicable diseases
- Target 3.8: Universal health coverage

**SDG 10**: Reduced Inequalities
- Target 10.2: Social inclusion
- Target 10.3: Equal opportunity

---

## 📝 Key Features

✅ User authentication
✅ Migrant registration
✅ Health record management
✅ Analytics dashboard
✅ Disease tracking
✅ SDG indicators

---

## 🔗 Important Files

- **SETUP_GUIDE.md** - Detailed setup instructions
- **PROJECT_SUMMARY.md** - Complete project overview
- **docs/05_user_manual.md** - How to use the system
- **docs/06_test_cases.md** - Testing procedures
- **FINAL_CHECKLIST.md** - Completion status

---

## 💡 Tips

1. Always start backend before frontend
2. Register demo users after backend starts
3. Check browser console (F12) for errors
4. Use demo credentials for quick testing
5. Read SETUP_GUIDE.md for detailed help

---

## 📞 Getting Help

1. Check SETUP_GUIDE.md troubleshooting
2. Review error messages in terminal
3. Check browser console (F12)
4. Verify all prerequisites installed
5. Ensure MySQL is running

---

## ✅ Success Indicators

- Backend shows: "Server running on http://localhost:5000"
- Frontend shows: "Local: http://localhost:5173/"
- Login page loads in browser
- Can login with demo credentials
- Dashboard displays correctly
- Can register migrants
- Can add health records
- Analytics update in real-time

---

**Project Status**: ✅ COMPLETE
**Version**: 1.0.0
**Last Updated**: November 2024
