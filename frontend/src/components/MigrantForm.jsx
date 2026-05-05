import { useState } from 'react';
import { api } from '../services/api';
import { translations } from '../i18n/translations';
import { states, statesAndDistricts } from '../data/statesDistricts';

function MigrantForm({ onMigrantCreated, language = 'en' }) {
  const t = translations[language];
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Male',
    native_state: '',
    language: '',
    contact: '',
    unique_id: '',
    state: '',
    district: ''
  });
  const [availableDistricts, setAvailableDistricts] = useState([]);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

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
    } else if (name === 'contact') {
      // Only allow digits and max 10 characters
      const cleaned = value.replace(/\D/g, '').slice(0, 10);
      setFormData({
        ...formData,
        [name]: cleaned
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const data = await api.createMigrant(formData);
      
      if (data.error) {
        setError(data.error);
      } else {
        setSuccess('Migrant registered successfully!');
        setFormData({
          name: '',
          age: '',
          gender: 'Male',
          native_state: '',
          language: '',
          contact: '',
          unique_id: '',
          state: '',
          district: ''
        });
        setAvailableDistricts([]);
        onMigrantCreated();
      }
    } catch (err) {
      setError('Failed to register migrant');
    }
  };

  return (
    <div className="card">
      <h2>{t.registerNewMigrant}</h2>
      
      {success && <div className="success-message">{t.successMigrant}</div>}
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit} className="migrant-form">
        <div className="form-group">
          <label>{t.name} *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label>{t.age} *</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label>{t.gender} *</label>
          <select name="gender" value={formData.gender} onChange={handleChange}>
            <option value="Male">{t.male}</option>
            <option value="Female">{t.female}</option>
            <option value="Other">{t.other}</option>
          </select>
        </div>
        
        <div className="form-group">
          <label>{t.nativeState} *</label>
          <input
            type="text"
            name="native_state"
            value={formData.native_state}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label>{t.language}</label>
          <input
            type="text"
            name="language"
            value={formData.language}
            onChange={handleChange}
          />
        </div>
        
        <div className="form-group">
          <label>{t.contact}</label>
          <input
            type="tel"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            placeholder="Enter 10-digit mobile number"
            maxLength="10"
          />
          <small style={{ color: '#666', fontSize: '12px' }}>
            {formData.contact.length}/10 digits
          </small>
        </div>
        
        <div className="form-group">
          <label>Current State *</label>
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
          <label>Current District *</label>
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
        
        <div className="form-group full-width">
          <label>{t.uniqueId} *</label>
          <input
            type="text"
            name="unique_id"
            value={formData.unique_id}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group full-width">
          <button type="submit" className="btn-primary">
            {t.registerMigrant}
          </button>
        </div>
      </form>
    </div>
  );
}

export default MigrantForm;
