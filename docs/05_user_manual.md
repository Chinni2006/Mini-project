# User Manual

## Digital Health Record Management System for Migrant Workers

### Table of Contents
1. [Getting Started](#getting-started)
2. [Login](#login)
3. [Dashboard Overview](#dashboard-overview)
4. [Registering Migrants](#registering-migrants)
5. [Managing Health Records](#managing-health-records)
6. [Viewing Analytics](#viewing-analytics)
7. [Troubleshooting](#troubleshooting)

---

## Getting Started

### System Requirements
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection
- Login credentials provided by system administrator

### Accessing the System
1. Open your web browser
2. Navigate to: `http://localhost:5173` (or your deployed URL)
3. You will see the login page

---

## Login

### Login Process
1. Enter your email address
2. Enter your password
3. Click "Login" button

### Demo Credentials
For testing purposes, use:
- **Admin**: admin@health.gov.in / admin123
- **Health Worker**: worker@health.gov.in / worker123

### Troubleshooting Login
- **"Invalid credentials"**: Check email and password spelling
- **"Failed to connect"**: Ensure backend server is running
- **Page not loading**: Check internet connection

---

## Dashboard Overview

After successful login, you'll see the main dashboard with:

### Left Panel
- **Migrant Registration Form**: Add new migrant workers
- **Registered Migrants List**: View all registered migrants

### Right Panel
- **Analytics Cards**: Quick statistics
- **Health Record Form**: Add health records
- **Health Records List**: View records for selected migrant
- **Top Diseases**: Most common diseases tracked

### Navigation Bar
- **System Title**: Shows current application
- **User Info**: Your name and role
- **Logout Button**: Exit the system

---

## Registering Migrants

### Step-by-Step Process

1. **Locate the Registration Form**
   - Found in the left panel of the dashboard
   - Title: "Register New Migrant"

2. **Fill Required Fields** (marked with *)
   - **Name**: Full name of the migrant worker
   - **Age**: Age in years
   - **Gender**: Select from dropdown (Male/Female/Other)
   - **Native State**: State of origin (e.g., Bihar, UP, West Bengal)
   - **Unique ID**: Unique identifier (e.g., MIG001)

3. **Fill Optional Fields**
   - **Language**: Primary language spoken
   - **Contact**: 10-digit mobile number

4. **Submit**
   - Click "Register Migrant" button
   - Success message will appear
   - Form will clear automatically
   - New migrant appears in the list below

### Field Guidelines

**Name**
- Enter full name as per ID documents
- Example: "Rajesh Kumar"

**Age**
- Must be between 1-120 years
- Enter numeric value only

**Native State**
- Enter the state name
- Examples: Bihar, Uttar Pradesh, West Bengal, Jharkhand

**Language**
- Primary language for communication
- Examples: Hindi, Bengali, Tamil, Malayalam

**Contact**
- 10-digit mobile number
- Format: 9876543210 (no spaces or dashes)

**Unique ID**
- Must be unique across all migrants
- Suggested format: MIG001, MIG002, etc.
- System will reject duplicate IDs

---

## Managing Health Records

### Selecting a Migrant

1. **View Migrant List**
   - Located in left panel below registration form
   - Shows all registered migrants

2. **Click on a Migrant**
   - Click anywhere on the migrant card
   - Selected migrant will be highlighted in blue
   - Health records for that migrant will load on the right

### Adding Health Records

1. **Ensure a Migrant is Selected**
   - Health record form only works when a migrant is selected

2. **Fill Health Record Form**
   - **Disease*** (Required): Name of disease/condition
   - **Diagnosis Date*** (Required): Date when diagnosed
   - **Treatment**: Treatment plan or medications
   - **Follow-up Date**: Next appointment date
   - **Notes**: Additional observations

3. **Submit**
   - Click "Add Health Record" button
   - Success message appears
   - Record appears in the list below

### Viewing Health Records

- **Location**: Right panel, below health record form
- **Display**: Shows all records for selected migrant
- **Information Shown**:
  - Disease name (in red)
  - Diagnosis date
  - Treatment details
  - Follow-up date
  - Additional notes

### Health Record Examples

**Example 1: Tuberculosis**
- Disease: Tuberculosis
- Diagnosis Date: 2024-01-15
- Treatment: DOT therapy initiated, Rifampicin + Isoniazid
- Follow-up Date: 2024-02-15
- Notes: Patient responding well to treatment

**Example 2: Malaria**
- Disease: Malaria
- Diagnosis Date: 2024-03-10
- Treatment: Artemisinin-based combination therapy
- Follow-up Date: 2024-03-20
- Notes: Fever subsided after 3 days

---

## Viewing Analytics

### Analytics Cards

Located at the top of the right panel:

1. **Total Migrants** (Purple Card)
   - Shows total number of registered migrants
   - Updates automatically when new migrants are added

2. **Health Records** (Green Card)
   - Shows total number of health records
   - Updates when new records are created

### Top Diseases List

Located at the bottom of the right panel:

- **Purpose**: Shows most common diseases
- **Display**: Disease name with count badge
- **Sorting**: Ordered by frequency (most common first)
- **Use Case**: Identify disease patterns for intervention

### SDG Indicators

The analytics endpoint also provides SDG-related metrics:
- SDG 3: Good Health and Well-Being
- SDG 10: Reduced Inequalities
- Shows system contribution to these goals

---

## Troubleshooting

### Common Issues

**Issue: "Migrant not appearing in list"**
- Solution: Check for success message after registration
- Verify all required fields were filled
- Refresh the page

**Issue: "Cannot add health record"**
- Solution: Ensure a migrant is selected (highlighted in blue)
- Check that required fields are filled
- Verify diagnosis date format

**Issue: "Unique ID already exists"**
- Solution: Each migrant needs a unique ID
- Try a different ID (e.g., MIG006 instead of MIG001)

**Issue: "Analytics not updating"**
- Solution: Refresh the page
- Check internet connection
- Verify backend server is running

**Issue: "Cannot see health records"**
- Solution: Click on a migrant to select them
- Ensure the migrant has health records
- Check that backend is responding

### Getting Help

If you encounter issues not covered here:
1. Check that backend server is running (port 5000)
2. Check browser console for errors (F12)
3. Verify database connection
4. Contact system administrator

---

## Best Practices

### Data Entry
- Always fill required fields completely
- Use consistent naming conventions
- Double-check unique IDs before submission
- Enter dates in correct format

### Privacy
- Log out when finished
- Don't share login credentials
- Keep patient information confidential

### Regular Use
- Register migrants as soon as they arrive
- Update health records promptly
- Review analytics regularly for patterns
- Follow up on scheduled appointments

---

## Keyboard Shortcuts

- **Tab**: Move between form fields
- **Enter**: Submit form (when in text input)
- **Esc**: Clear error messages (if implemented)

---

## System Limits

- **Migrant Name**: Up to 100 characters
- **Disease Name**: Up to 200 characters
- **Treatment/Notes**: Up to 65,535 characters (text field)
- **Contact**: Exactly 10 digits
- **Unique ID**: Up to 50 characters

---

## Glossary

- **Migrant**: A worker who has moved from another state to Kerala
- **Health Record**: Documentation of a disease diagnosis and treatment
- **Unique ID**: A unique identifier assigned to each migrant
- **SDG**: Sustainable Development Goals (UN 2030 Agenda)
- **Follow-up**: Scheduled next appointment or check-up
- **Analytics**: Statistical summary of system data

---

## Contact Information

For technical support or questions:
- System Administrator: [Contact details]
- Health Department: [Contact details]
- Emergency: [Contact