@echo off
echo ========================================
echo Digital Health Record Management System
echo ========================================
echo.

echo Checking prerequisites...
echo.

REM Check Node.js
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo [OK] Node.js is installed

REM Check MySQL
mysql --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [WARNING] MySQL command not found in PATH
    echo Make sure MySQL is installed and running
    echo.
)

echo.
echo ========================================
echo Setup Instructions
echo ========================================
echo.
echo 1. Make sure MySQL is running
echo 2. Import database schema:
echo    mysql -u root -p ^< database\schema.sql
echo    mysql -u root -p migrant_health_db ^< database\sample_data.sql
echo.
echo 3. Configure backend .env file:
echo    cd backend
echo    copy ..\.env.example .env
echo    Edit .env with your MySQL password
echo.
echo 4. Install and start backend:
echo    cd backend
echo    npm install
echo    npm start
echo.
echo 5. Register demo users (in new terminal):
echo    cd backend
echo    node register_demo_users.js
echo.
echo 6. Install and start frontend (in new terminal):
echo    cd frontend
echo    npm install
echo    npm run dev
echo.
echo 7. Open browser: http://localhost:5173
echo    Login: admin@health.gov.in / admin123
echo.
echo ========================================
echo For detailed instructions, see:
echo - SETUP_GUIDE.md
echo - README.md
echo ========================================
echo.
pause
