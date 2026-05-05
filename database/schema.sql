-- Create Database
CREATE DATABASE IF NOT EXISTS migrant_health_db;
USE migrant_health_db;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin', 'doctor', 'migrant_worker') DEFAULT 'migrant_worker',
    state VARCHAR(100),
    district VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Migrants Table
CREATE TABLE IF NOT EXISTS migrants (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    age INT NOT NULL,
    gender ENUM('Male', 'Female', 'Other') NOT NULL,
    native_state VARCHAR(100) NOT NULL,
    language VARCHAR(50),
    contact VARCHAR(15),
    unique_id VARCHAR(50) UNIQUE NOT NULL,
    state VARCHAR(100),
    district VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Health Records Table
CREATE TABLE IF NOT EXISTS health_records (
    id INT AUTO_INCREMENT PRIMARY KEY,
    migrant_id INT NOT NULL,
    disease VARCHAR(200) NOT NULL,
    diagnosis_date DATE NOT NULL,
    treatment TEXT,
    follow_up_date DATE,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (migrant_id) REFERENCES migrants(id) ON DELETE CASCADE
);

-- Visit Logs Table
CREATE TABLE IF NOT EXISTS visit_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    migrant_id INT NOT NULL,
    facility_name VARCHAR(200),
    visit_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (migrant_id) REFERENCES migrants(id) ON DELETE CASCADE
);

-- Create indexes for better performance
CREATE INDEX idx_migrant_unique_id ON migrants(unique_id);
CREATE INDEX idx_health_records_migrant ON health_records(migrant_id);
CREATE INDEX idx_visit_logs_migrant ON visit_logs(migrant_id);
