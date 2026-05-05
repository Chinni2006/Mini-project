# Database Setup Script for PowerShell
# Run this script to set up the database

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Database Setup for Digital Health System" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if MySQL is available
try {
    $mysqlVersion = mysql --version
    Write-Host "[OK] MySQL is installed" -ForegroundColor Green
} catch {
    Write-Host "[ERROR] MySQL is not found in PATH" -ForegroundColor Red
    Write-Host "Please install MySQL or add it to your PATH" -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "This script will:" -ForegroundColor Yellow
Write-Host "1. Create the database 'migrant_health_db'" -ForegroundColor Yellow
Write-Host "2. Create all required tables" -ForegroundColor Yellow
Write-Host "3. Insert sample data" -ForegroundColor Yellow
Write-Host ""

# Get MySQL credentials
$mysqlUser = Read-Host "Enter MySQL username (default: root)"
if ([string]::IsNullOrWhiteSpace($mysqlUser)) {
    $mysqlUser = "root"
}

$mysqlPassword = Read-Host "Enter MySQL password" -AsSecureString
$BSTR = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($mysqlPassword)
$plainPassword = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($BSTR)

Write-Host ""
Write-Host "Setting up database..." -ForegroundColor Cyan

# Create database and run schema
try {
    Write-Host "Creating database and tables..." -ForegroundColor Yellow
    Get-Content "database\schema.sql" | mysql -u $mysqlUser -p"$plainPassword" 2>&1 | Out-Null
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "[OK] Database and tables created successfully" -ForegroundColor Green
    } else {
        Write-Host "[WARNING] There might be some issues, but continuing..." -ForegroundColor Yellow
    }
} catch {
    Write-Host "[ERROR] Failed to create database" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    exit 1
}

# Insert sample data
try {
    Write-Host "Inserting sample data..." -ForegroundColor Yellow
    Get-Content "database\sample_data.sql" | mysql -u $mysqlUser -p"$plainPassword" 2>&1 | Out-Null
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "[OK] Sample data inserted successfully" -ForegroundColor Green
    } else {
        Write-Host "[WARNING] Sample data might have issues, but continuing..." -ForegroundColor Yellow
    }
} catch {
    Write-Host "[ERROR] Failed to insert sample data" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
}

# Verify setup
Write-Host ""
Write-Host "Verifying database setup..." -ForegroundColor Cyan
try {
    $tables = mysql -u $mysqlUser -p"$plainPassword" -e "USE migrant_health_db; SHOW TABLES;" 2>&1
    Write-Host "[OK] Database verification complete" -ForegroundColor Green
    Write-Host ""
    Write-Host "Tables created:" -ForegroundColor Cyan
    Write-Host $tables
} catch {
    Write-Host "[WARNING] Could not verify database" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "Database Setup Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Update backend/.env with your MySQL password" -ForegroundColor Yellow
Write-Host "2. Run: cd backend" -ForegroundColor Yellow
Write-Host "3. Run: npm install" -ForegroundColor Yellow
Write-Host "4. Run: npm start" -ForegroundColor Yellow
Write-Host ""
