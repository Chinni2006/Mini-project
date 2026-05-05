# District-Based Filtering Implementation Guide

## Overview
This system now includes state and district fields for all users and migrant workers. Doctors can only view migrant workers registered in their own district.

## Changes Made

### 1. Database Schema
- Added `state` and `district` columns to both `users` and `migrants` tables
- Migration script: `backend/add_district_state.js`

### 2. Backend Changes

#### Models
- **User Model** (`backend/src/models/user.js`)
  - Updated to store state and district during registration
  - Handles both new and legacy database schemas

- **Migrant Model** (`backend/src/models/migrant.js`)
  - Added state and district fields
  - New method: `findByDistrict(district)` - fetches migrants by district

#### Controllers
- **Auth Controller** (`backend/src/controllers/authController.js`)
  - Registration now requires state and district
  - Returns state and district in user response

- **Migrant Controller** (`backend/src/controllers/migrantController.js`)
  - `createMigrant`: Now requires state and district
  - `getAllMigrants`: Filters by district for doctors, shows all for admin/health workers

#### Middleware
- **Auth Middleware** (`backend/src/middlewares/authMiddleware.js`)
  - Extracts user info from request headers
  - Attaches user object (including district) to request

#### Routes
- **Migrant Routes** (`backend/src/routes/migrantRoutes.js`)
  - Added authentication middleware to all routes

### 3. Frontend Changes

#### Data
- **States and Districts** (`frontend/src/data/statesDistricts.js`)
  - Complete list of Indian states and their districts
  - Exported as `states` array and `statesAndDistricts` object

#### Components
- **Login Page** (`frontend/src/pages/LoginPage.jsx`)
  - Added state dropdown (all Indian states)
  - Added district dropdown (dynamically populated based on selected state)
  - District dropdown is disabled until state is selected
  - Both fields are required for signup

- **Migrant Form** (`frontend/src/components/MigrantForm.jsx`)
  - Added state and district dropdowns
  - Same cascading behavior as login page
  - Labels: "Current State" and "Current District"

#### Services
- **API Service** (`frontend/src/services/api.js`)
  - Added user session management
  - Stores current user in localStorage
  - Sends user info (id, role, district) in request headers
  - All API calls now include authentication headers

## How It Works

### Registration Flow
1. User selects their state from dropdown
2. District dropdown populates with districts for that state
3. User selects their district
4. On registration, state and district are saved to database

### Doctor Dashboard Flow
1. Doctor logs in
2. User info (including district) is stored in localStorage
3. When fetching migrants, API sends doctor's district in headers
4. Backend filters migrants to show only those from doctor's district
5. Admin and health workers see all migrants (no filtering)

### Migrant Registration Flow
1. When registering a new migrant, state and district must be selected
2. Migrant is associated with the selected district
3. Only doctors from that district can view this migrant

## Testing

### Test Scenario 1: Doctor Registration
1. Register as a doctor
2. Select state: "Karnataka"
3. Select district: "Bengaluru Urban"
4. Complete registration

### Test Scenario 2: Migrant Registration
1. Login as admin or health worker
2. Register a migrant
3. Select state: "Karnataka"
4. Select district: "Bengaluru Urban"

### Test Scenario 3: District Filtering
1. Login as the doctor from Bengaluru Urban
2. View migrants list
3. Should only see migrants from Bengaluru Urban
4. Login as admin
5. Should see all migrants regardless of district

## Migration Instructions

If you have existing data:
1. Run the migration: `node backend/add_district_state.js`
2. Existing users and migrants will have NULL values for state/district
3. Update existing records manually or through admin interface
4. Consider making state/district required in future

## API Changes

### POST /api/auth/register
**New Required Fields:**
- `state` (string)
- `district` (string)

### POST /api/migrants
**New Required Fields:**
- `state` (string)
- `district` (string)

### GET /api/migrants
**Behavior Change:**
- Now filters by district for doctors
- Requires authentication headers
- Returns all migrants for admin/health workers

## Notes
- State and district are now mandatory for all new registrations
- Existing data may need manual updates
- District filtering only applies to doctors
- Admin and health workers have full access to all data
