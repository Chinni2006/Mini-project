-- Complete Database Setup Script
-- Run this entire file in MySQL client

-- Create Database
CREATE DATABASE IF NOT EXISTS migrant_health_db;
USE migrant_health_db;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin', 'doctor', 'health_worker', 'migrant_worker') DEFAULT 'migrant_worker',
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

-- Insert Sample Migrants
INSERT INTO migrants (name, age, gender, native_state, language, contact, unique_id) VALUES
('Rajesh Kumar', 32, 'Male', 'Bihar', 'Hindi', '9876543210', 'MIG001'),
('Suresh Yadav', 28, 'Male', 'Uttar Pradesh', 'Hindi', '9876543211', 'MIG002'),
('Ramesh Mandal', 35, 'Male', 'West Bengal', 'Bengali', '9876543212', 'MIG003'),
('Prakash Singh', 40, 'Male', 'Jharkhand', 'Hindi', '9876543213', 'MIG004'),
('Dinesh Sharma', 29, 'Male', 'Madhya Pradesh', 'Hindi', '9876543214', 'MIG005');

-- Insert Sample Health Records
INSERT INTO health_records (migrant_id, disease, diagnosis_date, treatment, follow_up_date, notes) VALUES
(1, 'Tuberculosis', '2024-01-15', 'DOT therapy initiated, Rifampicin + Isoniazid', '2024-02-15', 'Patient responding well to treatment'),
(1, 'Malaria', '2024-03-10', 'Artemisinin-based combination therapy', '2024-03-20', 'Fever subsided after 3 days'),
(2, 'Dengue Fever', '2024-02-20', 'Supportive care, fluid management', '2024-03-05', 'Platelet count improving'),
(3, 'Typhoid', '2024-01-25', 'Azithromycin 500mg for 7 days', '2024-02-10', 'Complete recovery'),
(4, 'Skin Infection', '2024-03-01', 'Topical antibiotics, oral antibiotics', '2024-03-15', 'Infection clearing'),
(5, 'Respiratory Infection', '2024-02-15', 'Amoxicillin, rest advised', '2024-03-01', 'Symptoms resolved');

-- Insert Sample Visit Logs
INSERT INTO visit_logs (migrant_id, facility_name, visit_date) VALUES
(1, 'Primary Health Center, Ernakulam', '2024-01-15'),
(1, 'Primary Health Center, Ernakulam', '2024-02-15'),
(2, 'Community Health Center, Thrissur', '2024-02-20'),
(3, 'District Hospital, Kochi', '2024-01-25'),
(4, 'Primary Health Center, Kollam', '2024-03-01'),
(5, 'Community Health Center, Kozhikode', '2024-02-15');

-- Verify setup
SELECT 'Database setup complete!' AS Status;
SELECT 'Tables created:' AS Info;
SHOW TABLES;
SELECT 'Sample migrants:' AS Info;
SELECT COUNT(*) AS total_migrants FROM migrants;
SELECT 'Sample health records:' AS Info;
SELECT COUNT(*) AS total_records FROM health_records;
