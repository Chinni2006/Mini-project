# System Design Document

## 1. System Architecture

### High-Level Architecture

```
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│                 │         │                 │         │                 │
│  React Frontend │◄───────►│  Express API    │◄───────►│  MySQL Database │
│  (Port 5173)    │  HTTP   │  (Port 5000)    │  SQL    │                 │
│                 │         │                 │         │                 │
└─────────────────┘         └─────────────────┘         └─────────────────┘
```

### Technology Stack

**Frontend:**
- React 18.2 with Vite
- Vanilla CSS for styling
- Fetch API for HTTP requests

**Backend:**
- Node.js with Express
- ES Modules (import/export)
- bcrypt for password hashing
- CORS enabled

**Database:**
- MySQL 8.0+
- mysql2/promise for async operations

## 2. Database Design

### Entity Relationship Diagram

```
┌──────────────┐         ┌──────────────┐         ┌──────────────────┐
│    users     │         │   migrants   │         │  health_records  │
├──────────────┤         ├──────────────┤         ├──────────────────┤
│ id (PK)      │         │ id (PK)      │◄────────│ id (PK)          │
│ name         │         │ name         │         │ migrant_id (FK)  │
│ email        │         │ age          │         │ disease          │
│ password_hash│         │ gender       │         │ diagnosis_date   │
│ role         │         │ native_state │         │ treatment        │
│ created_at   │         │ language     │         │ follow_up_date   │
└──────────────┘         │ contact      │         │ notes            │
                         │ unique_id    │         │ created_at       │
                         │ created_at   │         └──────────────────┘
                         └──────────────┘
                                │
                                │
                                ▼
                         ┌──────────────┐
                         │  visit_logs  │
                         ├──────────────┤
                         │ id (PK)      │
                         │ migrant_id(FK)│
                         │ facility_name│
                         │ visit_date   │
                         │ created_at   │
                         └──────────────┘
```

### Table Schemas

**users**
- Primary Key: id
- Unique: email
- Enum: role (admin, health_worker)

**migrants**
- Primary Key: id
- Unique: unique_id
- Enum: gender (Male, Female, Other)

**health_records**
- Primary Key: id
- Foreign Key: migrant_id → migrants(id)
- Cascade delete on migrant deletion

**visit_logs**
- Primary Key: id
- Foreign Key: migrant_id → migrants(id)
- Cascade delete on migrant deletion

## 3. API Design

### Authentication Endpoints

**POST /api/auth/register**
- Request: `{ name, email, password, role }`
- Response: `{ message, user: { id, name, email, role } }`

**POST /api/auth/login**
- Request: `{ email, password }`
- Response: `{ message, user: { id, name, email, role } }`

### Migrant Endpoints

**GET /api/migrants**
- Response: `{ migrants: [...] }`

**POST /api/migrants**
- Request: `{ name, age, gender, native_state, language, contact, unique_id }`
- Response: `{ message, migrant: {...} }`

**GET /api/migrants/:id**
- Response: `{ migrant: {...} }`

### Health Record Endpoints

**POST /api/records**
- Request: `{ migrant_id, disease, diagnosis_date, treatment, follow_up_date, notes }`
- Response: `{ message, record: {...} }`

**GET /api/records/migrant/:migrantId**
- Response: `{ records: [...] }`

**GET /api/records**
- Response: `{ records: [...] }`

### Analytics Endpoint

**GET /api/analytics**
- Response: `{ totalMigrants, totalRecords, topDiseases: [...], sdgIndicators: {...} }`

## 4. Frontend Architecture

### Component Hierarchy

```
App
├── LoginPage
│   └── Login Form
└── Dashboard
    ├── Navbar
    ├── Left Panel
    │   ├── MigrantForm
    │   └── Migrant List
    └── Right Panel
        ├── AnalyticsCard (x2)
        ├── HealthRecordForm
        ├── Health Records List
        └── Top Diseases List
```

### State Management

- **App Level**: User authentication state
- **Dashboard Level**: Migrants, selected migrant, health records, analytics
- **Component Level**: Form data, loading states, error messages

### Data Flow

1. User logs in → User state stored in App
2. Dashboard loads → Fetches migrants and analytics
3. User selects migrant → Fetches health records for that migrant
4. User creates migrant/record → Refreshes relevant data

## 5. Security Considerations

### Authentication
- Passwords hashed with bcrypt (10 rounds)
- Simple session management (no JWT for mini project)
- User info returned on successful login

### Data Validation
- Required field validation on frontend and backend
- Email format validation
- Unique ID uniqueness check
- Age range validation

### CORS
- Enabled for localhost development
- Frontend (5173) can access backend (5000)

## 6. Deployment Considerations

### Development Setup
- Backend: `npm start` on port 5000
- Frontend: `npm run dev` on port 5173
- Database: MySQL running locally

### Production Recommendations
- Use environment variables for all config
- Implement JWT authentication
- Add HTTPS
- Use production database
- Add rate limiting
- Implement proper logging
- Add input sanitization

## 7. Future Enhancements

1. **Authentication**: JWT tokens, refresh tokens
2. **Authorization**: Role-based access control
3. **Features**: 
   - Visit log management
   - Report generation (PDF)
   - Data export (CSV/Excel)
   - Advanced analytics
   - Notification system
4. **UI/UX**: 
   - Mobile responsive design
   - Dark mode
   - Accessibility improvements
5. **Integration**: 
   - SMS notifications
   - Email alerts
   - Government health systems
