# Test Cases

## 1. Authentication Tests

### Test Case 1.1: User Registration
**Objective**: Verify user can register successfully
**Steps**:
1. Send POST to `/api/auth/register`
2. Body: `{ name: "Test User", email: "test@example.com", password: "test123", role: "health_worker" }`
**Expected**: Status 201, user object returned

### Test Case 1.2: Duplicate Email Registration
**Objective**: Verify system rejects duplicate emails
**Steps**:
1. Register user with email "test@example.com"
2. Try registering again with same email
**Expected**: Status 400, error message "Email already registered"

### Test Case 1.3: Successful Login
**Objective**: Verify user can login with correct credentials
**Steps**:
1. POST to `/api/auth/login`
2. Body: `{ email: "admin@health.gov.in", password: "admin123" }`
**Expected**: Status 200, user object with id, name, email, role

### Test Case 1.4: Failed Login - Wrong Password
**Objective**: Verify system rejects incorrect password
**Steps**:
1. POST to `/api/auth/login`
2. Body: `{ email: "admin@health.gov.in", password: "wrongpass" }`
**Expected**: Status 401, error "Invalid credentials"

## 2. Migrant Management Tests

### Test Case 2.1: Create Migrant
**Objective**: Verify migrant registration
**Steps**:
1. POST to `/api/migrants`
2. Body: `{ name: "Test Migrant", age: 30, gender: "Male", native_state: "Bihar", unique_id: "TEST001" }`
**Expected**: Status 201, migrant object returned

### Test Case 2.2: Duplicate Unique ID
**Objective**: Verify system rejects duplicate unique IDs
**Steps**:
1. Create migrant with unique_id "TEST001"
2. Try creating another with same unique_id
**Expected**: Status 400, error "Unique ID already exists"

### Test Case 2.3: Get All Migrants
**Objective**: Verify retrieval of all migrants
**Steps**:
1. GET to `/api/migrants`
**Expected**: Status 200, array of migrants

### Test Case 2.4: Get Migrant by ID
**Objective**: Verify retrieval of specific migrant
**Steps**:
1. GET to `/api/migrants/1`
**Expected**: Status 200, migrant object with id=1

### Test Case 2.5: Missing Required Fields
**Objective**: Verify validation of required fields
**Steps**:
1. POST to `/api/migrants` with missing name
**Expected**: Status 400, error message about required fields

## 3. Health Record Tests

### Test Case 3.1: Create Health Record
**Objective**: Verify health record creation
**Steps**:
1. POST to `/api/records`
2. Body: `{ migrant_id: 1, disease: "Malaria", diagnosis_date: "2024-01-15", treatment: "ACT therapy" }`
**Expected**: Status 201, record object returned

### Test Case 3.2: Invalid Migrant ID
**Objective**: Verify system rejects records for non-existent migrants
**Steps**:
1. POST to `/api/records` with migrant_id: 99999
**Expected**: Status 404, error "Migrant not found"

### Test Case 3.3: Get Records by Migrant
**Objective**: Verify retrieval of migrant's health records
**Steps**:
1. GET to `/api/records/migrant/1`
**Expected**: Status 200, array of records for migrant_id=1

### Test Case 3.4: Get All Records
**Objective**: Verify retrieval of all health records
**Steps**:
1. GET to `/api/records`
**Expected**: Status 200, array of all records with migrant names

## 4. Analytics Tests

### Test Case 4.1: Get Analytics
**Objective**: Verify analytics data retrieval
**Steps**:
1. GET to `/api/analytics`
**Expected**: Status 200, object with totalMigrants, totalRecords, topDiseases, sdgIndicators

### Test Case 4.2: Top Diseases Calculation
**Objective**: Verify disease frequency calculation
**Steps**:
1. Create multiple records with same disease
2. GET to `/api/analytics`
**Expected**: topDiseases array sorted by count (descending)

## 5. Frontend Tests

### Test Case 5.1: Login Page Rendering
**Objective**: Verify login page displays correctly
**Steps**:
1. Open application in browser
2. Check for email and password fields
**Expected**: Login form visible with demo credentials shown

### Test Case 5.2: Dashboard Access After Login
**Objective**: Verify dashboard loads after successful login
**Steps**:
1. Login with valid credentials
2. Check dashboard components
**Expected**: Navbar, migrant form, and analytics visible

### Test Case 5.3: Migrant Form Submission
**Objective**: Verify migrant registration from frontend
**Steps**:
1. Fill migrant form with valid data
2. Click "Register Migrant"
**Expected**: Success message, form clears, migrant appears in list

### Test Case 5.4: Migrant Selection
**Objective**: Verify migrant selection functionality
**Steps**:
1. Click on a migrant in the list
2. Check if health records load
**Expected**: Migrant highlighted, health records displayed

### Test Case 5.5: Health Record Form Submission
**Objective**: Verify health record creation from frontend
**Steps**:
1. Select a migrant
2. Fill health record form
3. Submit
**Expected**: Success message, record appears in list

### Test Case 5.6: Analytics Display
**Objective**: Verify analytics cards show correct data
**Steps**:
1. Check analytics cards on dashboard
**Expected**: Total migrants and records match database counts

## 6. Integration Tests

### Test Case 6.1: End-to-End Migrant Registration
**Objective**: Test complete migrant registration flow
**Steps**:
1. Login as health worker
2. Register new migrant
3. Verify migrant in database
4. Check analytics updated
**Expected**: All steps successful, data consistent

### Test Case 6.2: End-to-End Health Record Creation
**Objective**: Test complete health record flow
**Steps**:
1. Login as health worker
2. Select migrant
3. Create health record
4. Verify record in database
5. Check analytics updated
**Expected**: All steps successful, disease count updated

## 7. Security Tests

### Test Case 7.1: Password Hashing
**Objective**: Verify passwords are hashed
**Steps**:
1. Register user
2. Check database for password_hash field
**Expected**: Password stored as bcrypt hash, not plain text

### Test Case 7.2: CORS Configuration
**Objective**: Verify CORS allows frontend access
**Steps**:
1. Make request from frontend (port 5173) to backend (port 5000)
**Expected**: Request successful, no CORS errors

## 8. Error Handling Tests

### Test Case 8.1: Database Connection Error
**Objective**: Verify graceful handling of DB errors
**Steps**:
1. Stop MySQL server
2. Try to fetch migrants
**Expected**: Status 500, error message returned

### Test Case 8.2: Invalid JSON
**Objective**: Verify handling of malformed requests
**Steps**:
1. Send POST with invalid JSON
**Expected**: Status 400, error message

## Test Execution Checklist

- [ ] All authentication tests pass
- [ ] All migrant management tests pass
- [ ] All health record tests pass
- [ ] All analytics tests pass
- [ ] All frontend tests pass
- [ ] All integration tests pass
- [ ] All security tests pass
- [ ] All error handling tests pass

## Testing Tools

**Backend Testing:**
- Postman or Thunder Client for API testing
- MySQL Workbench for database verification

**Frontend Testing:**
- Browser DevTools (F12)
- Manual UI testing
- Network tab for API call verification

## Bug Reporting Template

**Bug ID**: [Unique identifier]
**Title**: [Brief description]
**Severity**: [Critical/High/Medium/Low]
**Steps to Reproduce**: [Detailed steps]
**Expected Result**: [What should happen]
**Actual Result**: [What actually happens]
**Screenshots**: [If applicable]
**Environment**: [Browser, OS, etc.]
