# Feature Testing Checklist

## ✅ Password Features

### 1. Password Visibility Toggle
- [ ] Open login page
- [ ] Enter password in password field
- [ ] Click eye icon (👁️‍🗨️)
- [ ] Verify password becomes visible
- [ ] Click eye icon again (👁️)
- [ ] Verify password is hidden again
- [ ] Repeat on signup page

### 2. Password Strength Indicator
- [ ] Open signup page
- [ ] Enter weak password: `test`
  - [ ] See red bar and "Weak password" text
- [ ] Enter medium password: `Test1234`
  - [ ] See orange bar and "Medium password" text
- [ ] Enter strong password: `Test@1234`
  - [ ] See green bar and "Strong password" text
- [ ] Try to submit with weak password
  - [ ] See error: "Password must be at least 8 characters with 1 uppercase, 1 lowercase, 1 digit, and 1 special character"

### 3. Forgot Password
- [ ] Open login page
- [ ] Click "Forgot Password?" link below password field
- [ ] Modal opens
- [ ] Enter email address
- [ ] Click "Send Reset Link"
- [ ] See success message: "Password reset link has been sent to your email!"
- [ ] Modal closes automatically

---

## ✅ Appointment Booking (Migrant Worker)

### Setup
- [ ] Login as migrant worker
  - Email: `migrant@test.com`
  - Password: `migrant123`

### Book Appointment
- [ ] Navigate to "Appointments" tab
- [ ] Click "+ Book Appointment" button
- [ ] Modal opens with form
- [ ] Fill in appointment details:
  - [ ] Select doctor from dropdown (or leave as "Any Available Doctor")
  - [ ] Choose appointment date (today or future date)
  - [ ] Choose appointment time
  - [ ] Enter reason for visit (e.g., "Regular checkup")
  - [ ] Add notes (optional)
- [ ] Click "Book Appointment"
- [ ] See success alert
- [ ] Modal closes
- [ ] New appointment appears in list with "PENDING" status

### View Appointments
- [ ] See appointment card showing:
  - [ ] Reason for visit
  - [ ] Doctor name
  - [ ] Date and time
  - [ ] Status badge (yellow "PENDING")
  - [ ] Notes (if added)

---

## ✅ Appointment Management (Doctor)

### Setup
- [ ] Login as doctor
  - Email: `doctor@test.com`
  - Password: `doctor123`

### View Appointments
- [ ] Navigate to "Appointments" tab
- [ ] See list of appointments from patients
- [ ] Each appointment shows:
  - [ ] Patient name
  - [ ] Date and time
  - [ ] Reason for visit
  - [ ] Notes
  - [ ] Status badge

### Confirm Appointment
- [ ] Find appointment with "PENDING" status
- [ ] Click "✓ Confirm" button
- [ ] See success alert
- [ ] Status changes to "CONFIRMED" (blue badge)
- [ ] Confirm button disappears
- [ ] "✓ Mark Complete" button appears

### Reject Appointment
- [ ] Find appointment with "PENDING" status
- [ ] Click "✗ Reject" button
- [ ] See confirmation dialog
- [ ] Click OK
- [ ] See success message
- [ ] Status changes to "CANCELLED" (red badge)
- [ ] Action buttons disappear

### Complete Appointment
- [ ] Find appointment with "CONFIRMED" status
- [ ] Click "✓ Mark Complete" button
- [ ] See success alert
- [ ] Status changes to "COMPLETED" (green badge)
- [ ] Action button disappears

---

## ✅ Cross-User Testing

### Test Workflow
1. [ ] Login as migrant worker
2. [ ] Book 3 appointments with different doctors/times
3. [ ] Logout
4. [ ] Login as doctor
5. [ ] See all 3 appointments in pending state
6. [ ] Confirm 1 appointment
7. [ ] Reject 1 appointment
8. [ ] Leave 1 as pending
9. [ ] Logout
10. [ ] Login as migrant worker again
11. [ ] Verify appointment statuses match doctor's actions

---

## ✅ Password Validation Testing

### Valid Passwords (Should Work)
- [ ] `Test@1234` - All requirements met
- [ ] `MyPass#2024` - All requirements met
- [ ] `Secure$Pass1` - All requirements met
- [ ] `Admin@123` - All requirements met

### Invalid Passwords (Should Fail)
- [ ] `test` - Too short, no uppercase, no digit, no special char
- [ ] `Test1234` - No special character
- [ ] `test@1234` - No uppercase letter
- [ ] `TEST@1234` - No lowercase letter
- [ ] `TestPass@` - No digit
- [ ] `Test123` - No special character

---

## ✅ UI/UX Checks

### Password Features
- [ ] Eye icon is visible and clickable
- [ ] Password strength bar animates smoothly
- [ ] Colors are appropriate (red/orange/green)
- [ ] Forgot password modal is centered
- [ ] Modal has backdrop overlay
- [ ] Modal closes on backdrop click
- [ ] Modal closes on cancel button

### Appointment Features
- [ ] Book appointment button is prominent
- [ ] Modal form is well-organized
- [ ] Date picker doesn't allow past dates
- [ ] Time picker shows proper format
- [ ] Status badges have appropriate colors
- [ ] Action buttons are clearly labeled
- [ ] Confirmation dialogs appear for destructive actions
- [ ] Success messages are visible
- [ ] Empty state shows helpful message

---

## ✅ Data Persistence

### Test Data Persistence
- [ ] Book appointment as migrant worker
- [ ] Logout
- [ ] Login again as same migrant worker
- [ ] Verify appointment still exists
- [ ] Login as doctor
- [ ] Confirm the appointment
- [ ] Logout
- [ ] Login as migrant worker
- [ ] Verify status changed to "CONFIRMED"

---

## 🎯 Quick Test Scenario

**5-Minute Complete Test**:

1. **Signup Test** (2 min)
   - Try weak password → See error
   - Use strong password: `Test@1234`
   - Toggle password visibility
   - Complete signup

2. **Forgot Password Test** (30 sec)
   - Go to login
   - Click forgot password
   - Enter email
   - See success message

3. **Book Appointment** (1 min)
   - Login as migrant
   - Book appointment
   - See in list

4. **Manage Appointment** (1.5 min)
   - Login as doctor
   - Confirm appointment
   - Mark as complete
   - Verify status changes

---

## 📊 Expected Results

### Password Features
✅ Password visibility toggles correctly
✅ Strength indicator shows accurate feedback
✅ Validation prevents weak passwords
✅ Forgot password modal works smoothly

### Appointment Features
✅ Appointments are created successfully
✅ Appointments appear in both dashboards
✅ Status updates work correctly
✅ UI updates in real-time
✅ Data persists across sessions

---

## 🐛 Common Issues to Check

- [ ] Password toggle button doesn't overlap text
- [ ] Strength indicator appears only on signup
- [ ] Modal backdrop prevents clicking through
- [ ] Date picker doesn't allow past dates
- [ ] Status badges have correct colors
- [ ] Buttons are disabled during API calls
- [ ] Error messages are clear and helpful
- [ ] Success messages auto-dismiss
- [ ] Forms reset after submission
- [ ] No console errors in browser

---

## 📝 Notes

- All features work with existing demo accounts
- Database is automatically created on first run
- Appointments table is created with proper indexes
- All API endpoints are RESTful
- Frontend and backend validation match
- Real-time updates without page refresh
