USE migrant_health_db;

-- Insert Sample Users
-- IMPORTANT: To use the demo accounts, you MUST register them via the API first
-- The passwords will be properly hashed by bcrypt

-- To register demo users, use these API calls after starting the backend:

-- Register Admin:
-- POST http://localhost:5000/api/auth/register
-- Body: {"name":"Admin User","email":"admin@health.gov.in","password":"admin123","role":"admin"}

-- Alternatively, you can use any API testing tool (Postman, Thunder Client, curl) to register these users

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
