import { useState } from 'react';
import { api } from '../services/api';
import { translations } from '../i18n/translations';

function HealthRecordForm({ migrantId, onRecordCreated, language = 'en' }) {
  const t = translations[language];
  const [formData, setFormData] = useState({
    disease: '',
    diagnosis_date: '',
    treatment: '',
    follow_up_date: '',
    notes: ''
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const data = await api.createHealthRecord({
        ...formData,
        migrant_id: migrantId
      });
      
      if (data.error) {
        setError(data.error);
      } else {
        setSuccess('Health record created successfully!');
        setFormData({
          disease: '',
          diagnosis_date: '',
          treatment: '',
          follow_up_date: '',
          notes: ''
        });
        onRecordCreated();
      }
    } catch (err) {
      setError('Failed to create health record');
    }
  };

  if (!migrantId) {
    return (
      <div className="card">
        <h2>{t.addHealthRecord}</h2>
        <div className="empty-state">
          <p>{t.selectMigrant}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>{t.addHealthRecord}</h2>
      
      {success && <div className="success-message">{t.successRecord}</div>}
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit} className="record-form">
        <div className="form-group">
          <label>{t.disease} *</label>
          <input
            type="text"
            name="disease"
            value={formData.disease}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label>{t.diagnosisDate} *</label>
          <input
            type="date"
            name="diagnosis_date"
            value={formData.diagnosis_date}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label>{t.treatment}</label>
          <textarea
            name="treatment"
            value={formData.treatment}
            onChange={handleChange}
          />
        </div>
        
        <div className="form-group">
          <label>{t.followUpDate}</label>
          <input
            type="date"
            name="follow_up_date"
            value={formData.follow_up_date}
            onChange={handleChange}
          />
        </div>
        
        <div className="form-group">
          <label>{t.notes}</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
          />
        </div>
        
        <button type="submit" className="btn-primary">
          {t.addRecord}
        </button>
      </form>
    </div>
  );
}

export default HealthRecordForm;
