# Step-by-Step Setup Guide (Windows PowerShell)

## Complete Setup in 10 Easy Steps

---

## STEP 1: Check Prerequisites

Open PowerShell and check if you have everything installed:

```powershell
# Check Node.js
node --version

# Check npm
npm --version

# Check MySQL
mysql --version
```

**Expected Output:**
- Node.js: v16.x.x or higher
- npm: 8.x.x or higher
- MySQL: 8.0.x or higher

If any are missing, install them first!

---

## STEP 2: Navigate to Project Directory

```powershell
cd "C:\Users\ADMIN\Documents\Digital Health"
```

Or wherever your project is located.

---

## STEP 3: Setup Database (EASIEST METHOD)

### Option A: Using the Setup Script (RECOMMENDED)

```powershell
powershell -ExecutionPolicy Bypass -File setup_database.ps1
```

When prompted:
- Enter MySQL username: `root` (press Enter)
- Enter MySQL password: `your_mysql_password`

The script will automatically:
- Create the database
- Create all tables
- Insert sample data

### Option B: Manual Setup

If the script doesn't work, do this manually:

**Step 3a: Login to MySQL**
```powershell
mysql -u root -p
```
Enter your password when prompted.

**Step 3b: Inside MySQL, run these commands one by one:**
```sql
CREATE DATABASE IF NOT EXISTS migrant_health_db;
USE migrant_health_db;
```

**Step 3c: Copy and paste the schema**
- Open `database/schema.sql` in Kiro IDE
- Copy all the CREATE TABLE statements
- Paste them into the MySQL prompt
- Press Enter

**Step 3d: Copy and paste the sample data**
- Open `database/sample_data.sql` in Kiro IDE
- Copy all the INSERT statements
- Paste them into the MySQL prompt
- Press Enter

**Step 3e: Verify**
```sql
SHOW TABLES;
SELECT * FROM migrants;
exit
```

You should see 4 tables.

---

## STEP 4: Configure Backend Environment

**4a: Edit the .env file**

Open `backend/.env` in Kiro IDE and update:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YOUR_ACTUAL_MYSQL_PASSWORD_HERE
DB_NAME=migrant_health_db
PORT=5000
```

Replace `YOUR_ACTUAL_MYSQL_PASSWORD_HERE` with your real MySQL password!

**Save the file!**

---

## STEP 5: Install Backend Dependencies

```powershell
cd backend
npm install
```

Wait for installation to complete (may take 1-2 minutes).

---

## STEP 6: Start Backend Server

```powershell
npm start
```

**Expected Output:**
```
Server running on http://localhost:5000
```

**IMPORTANT: Keep this terminal window open!**

Test it by opening browser to: http://localhost:5000
You should see: `{"message":"Digital Health Record Management System API"}`

---

## STEP 7: Register Demo Users

**Open a NEW PowerShell window** (keep the backend running in the first one)

```powershell
cd "C:\Users\ADMIN\Documents\Digital Health\backend"
node register_demo_users.js
```

**Expected Output:**
```
✓ Successfully registered: admin@health.gov.in
✓ Successfully registered: worker@health.gov.in

Demo user registration complete!
```

If you see "Failed to register" with "Email already registered", that's OK - it means the users already exist!

---

## STEP 8: Install Frontend Dependencies

**In the same terminal (or open a third one):**

```powershell
cd "C:\Users\ADMIN\Documents\Digital Health\frontend"
npm install
```

Wait for installation to complete.

---

## STEP 9: Start Frontend Server

```powershell
npm run dev
```

**Expected Output:**
```
VITE v5.0.8  ready in XXX ms

➜  Local:   http://localhost:5173/
```

**IMPORTANT: Keep this terminal window open too!**

---

## STEP 10: Access the Application

**Open your web browser and go to:**

```
http://localhost:5173
```

**Login with:**
- Email: `admin@health.gov.in`
- Password: `admin123`

**You should see the dashboard!**

---

## Summary of Running Terminals

You should have 2 terminals running:

**Terminal 1 (Backend):**
```
C:\...\Digital Health\backend> npm start
Server running on http://localhost:5000
```

**Terminal 2 (Frontend):**
```
C:\...\Digital Health\frontend> npm run dev
➜  Local:   http://localhost:5173/
```

---

## Testing the Application

### Test 1: Register a Migrant

1. In the dashboard, fill the "Register New Migrant" form:
   - Name: `Test Worker`
   - Age: `30`
   - Gender: `Male`
   - Native State: `Bihar`
   - Language: `Hindi`
   - Contact: `9876543210`
   - Unique ID: `TEST001`

2. Click "Register Migrant"
3. You should see success message
4. Migrant appears in the list below

### Test 2: Add Health Record

1. Click on the migrant you just created (it will highlight in blue)
2. Fill the "Add Health Record" form:
   - Disease: `Malaria`
   - Diagnosis Date: Select today
   - Treatment: `Artemisinin therapy`
   - Follow-up Date: Select a future date
   - Notes: `Patient responding well`

3. Click "Add Health Record"
4. Record appears in the list

### Test 3: Check Analytics

Look at the top right:
- Total Migrants should show the count
- Health Records should show the count
- Top Diseases list should update

---

## Troubleshooting

### Problem: "Cannot connect to MySQL"

**Solution:**
1. Make sure MySQL service is running
2. Check your password in `backend/.env`
3. Try logging in manually: `mysql -u root -p`

### Problem: "Port 5000 already in use"

**Solution:**
1. Find what's using port 5000: `netstat -ano | findstr :5000`
2. Kill that process or change PORT in `.env` to 5001

### Problem: "Port 5173 already in use"

**Solution:**
1. Kill the process using that port
2. Or edit `frontend/vite.config.js` to use a different port

### Problem: "Failed to register demo users"

**Solution:**
1. Make sure backend is running first
2. Check http://localhost:5000 in browser
3. If users already exist, that's OK - just login

### Problem: "Cannot login"

**Solution:**
1. Make sure you registered demo users (Step 7)
2. Use correct credentials: `admin@health.gov.in` / `admin123`
3. Check browser console (F12) for errors

### Problem: "Database connection error"

**Solution:**
1. Verify MySQL is running
2. Check credentials in `backend/.env`
3. Test connection: `mysql -u root -p migrant_health_db`

---

## Quick Commands Reference

### Stop Everything
- Press `Ctrl + C` in each terminal
- Type `Y` to confirm

### Restart Backend
```powershell
cd backend
npm start
```

### Restart Frontend
```powershell
cd frontend
npm run dev
```

### Check Database
```powershell
mysql -u root -p
```
```sql
USE migrant_health_db;
SHOW TABLES;
SELECT * FROM migrants;
```

---

## Success Checklist

- [ ] MySQL is installed and running
- [ ] Database `migrant_health_db` created
- [ ] 4 tables exist (users, migrants, health_records, visit_logs)
- [ ] Backend `.env` file configured with correct password
- [ ] Backend dependencies installed (`npm install`)
- [ ] Backend server running on port 5000
- [ ] Demo users registered successfully
- [ ] Frontend dependencies installed (`npm install`)
- [ ] Frontend server running on port 5173
- [ ] Can access http://localhost:5173 in browser
- [ ] Can login with admin@health.gov.in / admin123
- [ ] Dashboard loads correctly
- [ ] Can register new migrant
- [ ] Can add health records
- [ ] Analytics display correctly

**If all items are checked, you're done! 🎉**

---

## Need More Help?

1. Check the error message carefully
2. Look at the Troubleshooting section above
3. Check browser console (F12) for frontend errors
4. Check terminal output for backend errors
5. Verify MySQL is running and accessible

---

## What's Next?

Once everything is working:
1. Explore all features
2. Try adding multiple migrants
3. Add various health records
4. Check the analytics
5. Read the User Manual: `docs/05_user_manual.md`
6. Review the code to understand how it works

**Congratulations on setting up the system!** 🚀
