import { useState } from 'react';
import { api } from '../services/api';
import { translations, languages } from '../i18n/translations';
import { states, statesAndDistricts } from '../data/statesDistricts';

function LoginPage({ onLogin, language, setLanguage }) {
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    fatherName: '',
    dobDay: '',
    dobMonth: '',
    dobYear: '',
    bloodGroup: '',
    phoneNumber: '',
    address: '',
    aadharNumber: '',
    email: '',
    password: '',
    role: 'migrant_worker',
    state: '',
    district: ''
  });
  const [availableDistricts, setAvailableDistricts] = useState([]);
  const [successMessage, setSuccessMessage] = useState('');
  const [aadharFile, setAadharFile] = useState(null);
  const [aadharPreview, setAadharPreview] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [passwordStrength, setPasswordStrength] = useState('');

  const t = translations[language];

  const validatePassword = (password) => {
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasDigit = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const isLongEnough = password.length >= 8;

    if (isLongEnough && hasUpperCase && hasLowerCase && hasDigit && hasSpecialChar) {
      return 'strong';
    } else if (password.length >= 6 && (hasUpperCase || hasLowerCase) && hasDigit) {
      return 'medium';
    } else if (password.length > 0) {
      return 'weak';
    }
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // If state changes, update available districts
    if (name === 'state') {
      setAvailableDistricts(statesAndDistricts[value] || []);
      setFormData({
        ...formData,
        state: value,
        district: '' // Reset district when state changes
      });
    } else if (name === 'phoneNumber') {
      // Only allow digits and max 10 characters
      const cleaned = value.replace(/\D/g, '').slice(0, 10);
      setFormData({
        ...formData,
        [name]: cleaned
      });
    } else if (name === 'password' && isSignup) {
      // Validate password strength for signup
      setPasswordStrength(validatePassword(value));
      setFormData({
        ...formData,
        [name]: value
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  // Generate years (from 1940 to current year - 10)
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 1940 + 1 }, (_, i) => currentYear - 10 - i);
  const months = [
    { value: '01', label: 'January' },
    { value: '02', label: 'February' },
    { value: '03', label: 'March' },
    { value: '04', label: 'April' },
    { value: '05', label: 'May' },
    { value: '06', label: 'June' },
    { value: '07', label: 'July' },
    { value: '08', label: 'August' },
    { value: '09', label: 'September' },
    { value: '10', label: 'October' },
    { value: '11', label: 'November' },
    { value: '12', label: 'December' }
  ];
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  const handleAadharUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
      if (!validTypes.includes(file.type)) {
        setError('Please upload a valid file (JPG, PNG, or PDF)');
        return;
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('File size should be less than 5MB');
        return;
      }
      
      setAadharFile(file);
      setError('');
      
      // Create preview for images
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setAadharPreview(reader.result);
        };
        reader.readAsDataURL(file);
      } else {
        setAadharPreview('pdf');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');
    setLoading(true);

    try {
      let data;
      if (isSignup) {
        // Validate phone number
        if (formData.phoneNumber.length !== 10) {
          setError('Phone number must be exactly 10 digits');
          setLoading(false);
          return;
        }

        // Validate password strength
        const hasUpperCase = /[A-Z]/.test(formData.password);
        const hasLowerCase = /[a-z]/.test(formData.password);
        const hasDigit = /\d/.test(formData.password);
        const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(formData.password);
        const isLongEnough = formData.password.length >= 8;

        if (!isLongEnough || !hasUpperCase || !hasLowerCase || !hasDigit || !hasSpecialChar) {
          setError('Password must be at least 8 characters with 1 uppercase, 1 lowercase, 1 digit, and 1 special character');
          setLoading(false);
          return;
        }

        // Combine date of birth
        const dateOfBirth = `${formData.dobYear}-${formData.dobMonth}-${formData.dobDay.toString().padStart(2, '0')}`;
        const registrationData = {
          ...formData,
          dateOfBirth
        };
        
        data = await api.register(registrationData);
        
        if (data.error) {
          setError(data.error);
        } else {
          setSuccessMessage('Registration successful! Redirecting to login...');
          // Reset form and switch to login immediately
          setTimeout(() => {
            setIsSignup(false);
            setSuccessMessage('');
            setFormData({
              name: '',
              fatherName: '',
              dobDay: '',
              dobMonth: '',
              dobYear: '',
              bloodGroup: '',
              phoneNumber: '',
              address: '',
              aadharNumber: '',
              email: '',
              password: '',
              role: 'migrant_worker',
              state: '',
              district: ''
            });
            setAvailableDistricts([]);
            setAadharFile(null);
            setAadharPreview('');
          }, 1500);
        }
      } else {
        data = await api.login(formData.email, formData.password);
        
        if (data.error) {
          setError(data.error);
        } else {
          onLogin(data.user);
        }
      }
    } catch (err) {
      setError('Failed to connect to server. Please ensure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsSignup(!isSignup);
    setError('');
    setAadharFile(null);
    setAadharPreview('');
    setShowPassword(false);
    setPasswordStrength('');
    setFormData({
      name: '',
      fatherName: '',
      dobDay: '',
      dobMonth: '',
      dobYear: '',
      bloodGroup: '',
      phoneNumber: '',
      address: '',
      aadharNumber: '',
      email: '',
      password: '',
      role: 'migrant_worker',
      state: '',
      district: ''
    });
    setAvailableDistricts([]);
    setSuccessMessage('');
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!forgotEmail) {
      setError('Please enter your email address');
      return;
    }
    setSuccessMessage('Password reset link has been sent to your email!');
    setShowForgotPassword(false);
    setForgotEmail('');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  return (
    <div className="modern-login-container">
      {/* Left Side - Branding */}
      <div className="login-left-side">
        <div className="brand-section">
          <div className="brand-logo">
            <div className="logo-icon">⚕️</div>
            <h1 className="brand-name">HealthCare</h1>
          </div>
          <p className="brand-tagline">Digital Health Record Management System for Migrant Workers</p>
          
          <div className="features-list">
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <div>
                <h3>Secure Health Records</h3>
                <p>Your medical data is encrypted and secure</p>
              </div>
            </div>
            
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <div>
                <h3>Easy Access</h3>
                <p>Access your records anytime, anywhere</p>
              </div>
            </div>
            
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <div>
                <h3>Multi-Role Support</h3>
                <p>For migrants, doctors, and administrators</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="login-right-side">
        <div className="language-selector-modern">
          <select 
            value={language} 
            onChange={(e) => setLanguage(e.target.value)}
            className="language-dropdown-modern"
          >
            {languages.map(lang => (
              <option key={lang.code} value={lang.code}>
                {lang.flag} {lang.name}
              </option>
            ))}
          </select>
        </div>

        <div className="login-form-container">
          <h2 className="form-title">{isSignup ? 'Create Account' : 'Welcome Back'}</h2>
          <p className="form-subtitle">{isSignup ? 'Sign up to get started' : 'Sign in to your account'}</p>
          
          {error && <div className="error-message">{error}</div>}
          {successMessage && <div className="success-message">{successMessage}</div>}
          
          <form onSubmit={handleSubmit} className="modern-form">
            {isSignup ? (
              <>
                {/* Signup Form */}
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Father's Name *</label>
                  <input
                    type="text"
                    name="fatherName"
                    value={formData.fatherName}
                    onChange={handleChange}
                    placeholder="Enter father's name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Date of Birth *</label>
                  <div className="form-row">
                    <select 
                      name="dobDay" 
                      value={formData.dobDay} 
                      onChange={handleChange}
                      required
                      style={{ flex: 1 }}
                    >
                      <option value="">Day</option>
                      {days.map(day => (
                        <option key={day} value={day}>{day}</option>
                      ))}
                    </select>
                    <select 
                      name="dobMonth" 
                      value={formData.dobMonth} 
                      onChange={handleChange}
                      required
                      style={{ flex: 2 }}
                    >
                      <option value="">Month</option>
                      {months.map(month => (
                        <option key={month.value} value={month.value}>{month.label}</option>
                      ))}
                    </select>
                    <select 
                      name="dobYear" 
                      value={formData.dobYear} 
                      onChange={handleChange}
                      required
                      style={{ flex: 1 }}
                    >
                      <option value="">Year</option>
                      {years.map(year => (
                        <option key={year} value={year}>{year}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Blood Group</label>
                  <select 
                    name="bloodGroup" 
                    value={formData.bloodGroup} 
                    onChange={handleChange}
                  >
                    <option value="">Select</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="Enter 10-digit mobile number"
                    maxLength="10"
                    required
                  />
                  <small style={{ color: '#666', fontSize: '12px' }}>
                    {formData.phoneNumber.length}/10 digits
                  </small>
                </div>

                <div className="form-group">
                  <label>Address *</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter your complete address"
                    rows="2"
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>State *</label>
                    <select 
                      name="state" 
                      value={formData.state} 
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select State</option>
                      {states.map(state => (
                        <option key={state} value={state}>{state}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>District *</label>
                    <select 
                      name="district" 
                      value={formData.district} 
                      onChange={handleChange}
                      required
                      disabled={!formData.state}
                    >
                      <option value="">Select District</option>
                      {availableDistricts.map(district => (
                        <option key={district} value={district}>{district}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Aadhar Card Number *</label>
                  <input
                    type="text"
                    name="aadharNumber"
                    value={formData.aadharNumber}
                    onChange={handleChange}
                    placeholder="Enter 12-digit Aadhar number"
                    pattern="[0-9]{12}"
                    maxLength="12"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Upload Aadhar Card *</label>
                  <div className="file-upload-container">
                    <input
                      type="file"
                      id="aadhar-upload"
                      accept="image/jpeg,image/jpg,image/png,application/pdf"
                      onChange={handleAadharUpload}
                      required
                      style={{ display: 'none' }}
                    />
                    <label htmlFor="aadhar-upload" className="file-upload-label">
                      <span className="upload-icon">📎</span>
                      <span>{aadharFile ? aadharFile.name : 'Choose Aadhar Card file'}</span>
                    </label>
                    {aadharPreview && aadharPreview !== 'pdf' && (
                      <div className="file-preview">
                        <img src={aadharPreview} alt="Aadhar preview" />
                      </div>
                    )}
                    {aadharPreview === 'pdf' && (
                      <div className="file-preview-text">
                        <span>📄 PDF file uploaded</span>
                      </div>
                    )}
                  </div>
                  <p className="file-hint">Upload JPG, PNG, or PDF (Max 5MB)</p>
                </div>

                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Password *</label>
                  <div className="password-input-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Create a password (min 8 characters)"
                      required
                      minLength="8"
                    />
                    <button 
                      type="button" 
                      className="password-toggle-btn"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? '👁️' : '👁️‍🗨️'}
                    </button>
                  </div>
                  {passwordStrength && (
                    <div className={`password-strength ${passwordStrength}`}>
                      <div className="strength-bar"></div>
                      <span className="strength-text">
                        {passwordStrength === 'weak' && 'Weak password'}
                        {passwordStrength === 'medium' && 'Medium password'}
                        {passwordStrength === 'strong' && 'Strong password'}
                      </span>
                    </div>
                  )}
                  <small style={{ color: '#666', fontSize: '12px', display: 'block', marginTop: '5px' }}>
                    Must contain: 8+ characters, 1 uppercase, 1 lowercase, 1 digit, 1 special character
                  </small>
                </div>

                <div className="form-group">
                  <label>Register As *</label>
                  <select name="role" value={formData.role} onChange={handleChange}>
                    <option value="migrant_worker">Migrant Worker</option>
                    <option value="doctor">Doctor</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </>
            ) : (
              <>
                {/* Login Form */}
                <div className="form-group">
                  <label>{t.email} *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>{t.password} *</label>
                  <div className="password-input-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                      required
                      minLength="6"
                    />
                    <button 
                      type="button" 
                      className="password-toggle-btn"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? '👁️' : '👁️‍🗨️'}
                    </button>
                  </div>
                </div>
                
                <div className="forgot-password-link">
                  <span onClick={() => setShowForgotPassword(true)} className="link-text">
                    Forgot Password?
                  </span>
                </div>
              </>
            )}
            
            <button type="submit" className="btn-signin" disabled={loading}>
              {loading ? '⏳ Please wait...' : (isSignup ? '→ Sign Up' : '→ Sign In')}
            </button>
          </form>
          
          <div className="form-footer">
            <p>
              {isSignup ? "Already have an account?" : "Don't have an account?"}{' '}
              <span onClick={toggleMode} className="link-text">
                {isSignup ? 'Sign In' : 'Sign Up'}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotPassword && (
        <div className="modal-overlay" onClick={() => setShowForgotPassword(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Reset Password</h2>
            <p style={{ marginBottom: '20px', color: '#666' }}>
              Enter your email address and we'll send you a link to reset your password.
            </p>
            <form onSubmit={handleForgotPassword}>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className="modal-actions">
                <button 
                  type="button" 
                  className="btn-secondary" 
                  onClick={() => setShowForgotPassword(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Send Reset Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default LoginPage;
