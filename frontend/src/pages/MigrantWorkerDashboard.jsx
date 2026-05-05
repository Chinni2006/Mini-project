import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { api } from '../services/api';
import { translations } from '../i18n/translations';

function MigrantWorkerDashboard({ user, onLogout, language, setLanguage }) {
  const [activeTab, setActiveTab] = useState('appointments');
  const [stats, setStats] = useState({
    totalAppointments: 0,
    healthRecords: 0,
    prescriptions: 0
  });
  const [appointments, setAppointments] = useState([]);
  const [healthRecords, setHealthRecords] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [showBookAppointmentModal, setShowBookAppointmentModal] = useState(false);
  const [doctors, setDoctors] = useState([]);
  const [newContact, setNewContact] = useState({ name: '', relationship: '', phone: '', email: '' });
  const [appointmentForm, setAppointmentForm] = useState({
    doctor_id: '',
    appointment_date: '',
    appointment_time: '',
    reason: '',
    notes: ''
  });
  const t = translations[language];

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      // Load appointments from API
      const appointmentsData = await api.getAppointmentsByPatient(user.id);
      setAppointments(appointmentsData.appointments || []);

      // Load doctors list
      const doctorsData = await api.getUsersByRole('doctor');
      setDoctors(doctorsData.users || []);

      // Load health records
      setHealthRecords([
        { id: 1, disease: 'Hypertension', diagnosis_date: '2024-11-15', treatment: 'Medication prescribed', notes: 'Monitor blood pressure regularly', doctor: 'Dr. Sharma' },
        { id: 2, disease: 'Common Cold', diagnosis_date: '2024-10-20', treatment: 'Rest and fluids', notes: 'Recovered', doctor: 'Dr. Patel' }
      ]);

      // Load prescriptions
      setPrescriptions([
        { id: 1, medication: 'Amlodipine 5mg', dosage: '1 tablet daily', duration: '30 days', prescribed_date: '2024-11-15', doctor: 'Dr. Sharma' },
        { id: 2, medication: 'Paracetamol 500mg', dosage: 'As needed', duration: '5 days', prescribed_date: '2024-10-20', doctor: 'Dr. Patel' }
      ]);

      // Load emergency contacts
      setEmergencyContacts([
        { id: 1, name: 'Rajesh Kumar', relationship: 'Brother', phone: '+91-9876543210', email: 'rajesh@example.com' }
      ]);

      // Load documents
      setDocuments([
        { id: 1, name: 'Medical Certificate.pdf', type: 'Medical', date: '2024-11-15', size: '245 KB' },
        { id: 2, name: 'Lab Report.pdf', type: 'Lab Report', date: '2024-10-20', size: '512 KB' }
      ]);

      setStats({
        totalAppointments: appointmentsData.appointments?.length || 0,
        healthRecords: 2,
        prescriptions: 2
      });
    } catch (error) {
      console.error('Failed to load user data:', error);
    }
  };

  const handleBookAppointment = async (e) => {
    e.preventDefault();
    try {
      const appointmentData = {
        patient_id: user.id,
        doctor_id: appointmentForm.doctor_id || null,
        appointment_date: appointmentForm.appointment_date,
        appointment_time: appointmentForm.appointment_time,
        reason: appointmentForm.reason,
        notes: appointmentForm.notes
      };

      await api.createAppointment(appointmentData);
      alert('Appointment booked successfully!');
      setShowBookAppointmentModal(false);
      setAppointmentForm({
        doctor_id: '',
        appointment_date: '',
        appointment_time: '',
        reason: '',
        notes: ''
      });
      loadUserData(); // Reload appointments
    } catch (error) {
      alert('Failed to book appointment: ' + error.message);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const newDoc = {
        id: documents.length + 1,
        name: file.name,
        type: 'Document',
        date: new Date().toISOString().split('T')[0],
        size: `${(file.size / 1024).toFixed(0)} KB`
      };
      setDocuments([...documents, newDoc]);
      setShowUploadModal(false);
      alert('Document uploaded successfully!');
    }
  };

  const handleAddContact = () => {
    if (newContact.name && newContact.phone) {
      const contact = {
        id: emergencyContacts.length + 1,
        ...newContact
      };
      setEmergencyContacts([...emergencyContacts, contact]);
      setNewContact({ name: '', relationship: '', phone: '', email: '' });
      setShowContactModal(false);
      alert('Emergency contact added successfully!');
    } else {
      alert('Please fill in name and phone number');
    }
  };

  const handleDeleteContact = (id) => {
    if (confirm('Are you sure you want to delete this contact?')) {
      setEmergencyContacts(emergencyContacts.filter(c => c.id !== id));
    }
  };

  const handleDeleteDocument = (id) => {
    if (confirm('Are you sure you want to delete this document?')) {
      setDocuments(documents.filter(d => d.id !== id));
    }
  };

  return (
    <div className="dashboard">
      <Navbar user={user} onLogout={onLogout} language={language} setLanguage={setLanguage} />
      
      <div className="migrant-dashboard-content">
        {/* Welcome Header */}
        <div className="welcome-header">
          <div>
            <h1>Welcome, {user.name}</h1>
            <p className="application-id">Application ID: <span>MWCFC{user.id.toString().padStart(5, '0')}</span></p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-content">
              <div>
                <p className="stat-label">Total Appointments</p>
                <h2 className="stat-value">{stats.totalAppointments}</h2>
              </div>
              <div className="stat-icon calendar-icon">📅</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-content">
              <div>
                <p className="stat-label">Health Records</p>
                <h2 className="stat-value blue">{stats.healthRecords}</h2>
              </div>
              <div className="stat-icon records-icon">📋</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-content">
              <div>
                <p className="stat-label">Prescriptions</p>
                <h2 className="stat-value purple">{stats.prescriptions}</h2>
              </div>
              <div className="stat-icon prescription-icon">💊</div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="dashboard-tabs">
          <button 
            className={`tab-btn ${activeTab === 'appointments' ? 'active' : ''}`}
            onClick={() => setActiveTab('appointments')}
          >
            Appointments
          </button>
          <button 
            className={`tab-btn ${activeTab === 'health-records' ? 'active' : ''}`}
            onClick={() => setActiveTab('health-records')}
          >
            Health Records
          </button>
          <button 
            className={`tab-btn ${activeTab === 'prescriptions' ? 'active' : ''}`}
            onClick={() => setActiveTab('prescriptions')}
          >
            Prescriptions
          </button>
          <button 
            className={`tab-btn ${activeTab === 'emergency' ? 'active' : ''}`}
            onClick={() => setActiveTab('emergency')}
          >
            Emergency Contacts
          </button>
          <button 
            className={`tab-btn ${activeTab === 'documents' ? 'active' : ''}`}
            onClick={() => setActiveTab('documents')}
          >
            Documents
          </button>
        </div>

        {/* Appointments Tab */}
        {activeTab === 'appointments' && (
          <div className="tab-content">
            <div className="section-header">
              <h2>My Appointments</h2>
              <button className="btn-primary" onClick={() => setShowBookAppointmentModal(true)}>
                + Book Appointment
              </button>
            </div>
            {appointments.length === 0 ? (
              <div className="empty-state">
                <p>No appointments scheduled</p>
                <button className="btn-primary" onClick={() => setShowBookAppointmentModal(true)}>
                  Book Your First Appointment
                </button>
              </div>
            ) : (
              <div className="appointments-list">
                {appointments.map((apt) => (
                  <div key={apt.id} className="appointment-card">
                    <div className="appointment-header">
                      <h3>{apt.reason}</h3>
                      <span className={`status-badge ${apt.status.toLowerCase()}`}>{apt.status}</span>
                    </div>
                    <p><strong>Doctor:</strong> {apt.doctor_name}</p>
                    <p><strong>Date:</strong> {apt.appointment_date}</p>
                    <p><strong>Time:</strong> {apt.appointment_time}</p>
                    {apt.notes && <p><strong>Notes:</strong> {apt.notes}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Health Records Tab */}
        {activeTab === 'health-records' && (
          <div className="tab-content">
            <div className="section-header">
              <h2>My Health Records</h2>
            </div>
            {healthRecords.length === 0 ? (
              <div className="empty-state">
                <p>No health records found</p>
                <p className="empty-subtitle">Your health records will appear here once added by healthcare providers</p>
              </div>
            ) : (
              <div className="records-list">
                {healthRecords.map((record) => (
                  <div key={record.id} className="record-card">
                    <h3>{record.disease}</h3>
                    <p><strong>Doctor:</strong> {record.doctor}</p>
                    <p><strong>Date:</strong> {new Date(record.diagnosis_date).toLocaleDateString()}</p>
                    <p><strong>Treatment:</strong> {record.treatment}</p>
                    {record.notes && <p><strong>Notes:</strong> {record.notes}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Prescriptions Tab */}
        {activeTab === 'prescriptions' && (
          <div className="tab-content">
            <div className="section-header">
              <h2>My Prescriptions</h2>
            </div>
            {prescriptions.length === 0 ? (
              <div className="empty-state">
                <p>No prescriptions found</p>
              </div>
            ) : (
              <div className="prescriptions-list">
                {prescriptions.map((rx) => (
                  <div key={rx.id} className="prescription-card">
                    <h3>{rx.medication}</h3>
                    <p><strong>Dosage:</strong> {rx.dosage}</p>
                    <p><strong>Duration:</strong> {rx.duration}</p>
                    <p><strong>Prescribed by:</strong> {rx.doctor}</p>
                    <p><strong>Date:</strong> {new Date(rx.prescribed_date).toLocaleDateString()}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Emergency Contacts Tab */}
        {activeTab === 'emergency' && (
          <div className="tab-content">
            <div className="section-header">
              <h2>Emergency Contacts</h2>
              <button className="btn-primary" onClick={() => setShowContactModal(true)}>
                + Add Contact
              </button>
            </div>
            {emergencyContacts.length === 0 ? (
              <div className="empty-state">
                <p>No emergency contacts added</p>
              </div>
            ) : (
              <div className="contacts-list">
                {emergencyContacts.map((contact) => (
                  <div key={contact.id} className="contact-card">
                    <div className="contact-info">
                      <h3>{contact.name}</h3>
                      <p><strong>Relationship:</strong> {contact.relationship}</p>
                      <p><strong>Phone:</strong> {contact.phone}</p>
                      {contact.email && <p><strong>Email:</strong> {contact.email}</p>}
                    </div>
                    <button className="btn-delete" onClick={() => handleDeleteContact(contact.id)}>
                      🗑️
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Documents Tab */}
        {activeTab === 'documents' && (
          <div className="tab-content">
            <div className="section-header">
              <h2>My Documents</h2>
              <button className="btn-primary" onClick={() => setShowUploadModal(true)}>
                ⬆ Upload Document
              </button>
            </div>
            {documents.length === 0 ? (
              <div className="empty-state">
                <p>No documents uploaded yet</p>
              </div>
            ) : (
              <div className="documents-grid">
                {documents.map((doc) => (
                  <div key={doc.id} className="document-card">
                    <div className="document-icon">📄</div>
                    <div className="document-info">
                      <h4>{doc.name}</h4>
                      <p className="document-meta">{doc.type} • {doc.size}</p>
                      <p className="document-date">{doc.date}</p>
                    </div>
                    <button className="btn-delete-small" onClick={() => handleDeleteDocument(doc.id)}>
                      🗑️
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Upload Document Modal */}
        {showUploadModal && (
          <div className="modal-overlay" onClick={() => setShowUploadModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h2>Upload Document</h2>
              <div className="upload-area">
                <input 
                  type="file" 
                  id="file-upload"
                  onChange={handleFileUpload}
                  accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                />
                <label htmlFor="file-upload" className="upload-label">
                  <span className="upload-icon">📁</span>
                  <p>Click to select a file</p>
                  <p className="upload-hint">PDF, JPG, PNG, DOC (Max 5MB)</p>
                </label>
              </div>
              <div className="modal-actions">
                <button className="btn-secondary" onClick={() => setShowUploadModal(false)}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Add Contact Modal */}
        {showContactModal && (
          <div className="modal-overlay" onClick={() => setShowContactModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h2>Add Emergency Contact</h2>
              <div className="form-group">
                <label>Name *</label>
                <input 
                  type="text"
                  value={newContact.name}
                  onChange={(e) => setNewContact({...newContact, name: e.target.value})}
                  placeholder="Enter name"
                />
              </div>
              <div className="form-group">
                <label>Relationship</label>
                <input 
                  type="text"
                  value={newContact.relationship}
                  onChange={(e) => setNewContact({...newContact, relationship: e.target.value})}
                  placeholder="e.g., Brother, Sister, Friend"
                />
              </div>
              <div className="form-group">
                <label>Phone Number *</label>
                <input 
                  type="tel"
                  value={newContact.phone}
                  onChange={(e) => setNewContact({...newContact, phone: e.target.value})}
                  placeholder="+91-XXXXXXXXXX"
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input 
                  type="email"
                  value={newContact.email}
                  onChange={(e) => setNewContact({...newContact, email: e.target.value})}
                  placeholder="email@example.com"
                />
              </div>
              <div className="modal-actions">
                <button className="btn-secondary" onClick={() => setShowContactModal(false)}>
                  Cancel
                </button>
                <button className="btn-primary" onClick={handleAddContact}>
                  Add Contact
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Book Appointment Modal */}
        {showBookAppointmentModal && (
          <div className="modal-overlay" onClick={() => setShowBookAppointmentModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h2>Book Appointment</h2>
              <form onSubmit={handleBookAppointment}>
                <div className="form-group">
                  <label>Select Doctor</label>
                  <select
                    value={appointmentForm.doctor_id}
                    onChange={(e) => setAppointmentForm({...appointmentForm, doctor_id: e.target.value})}
                  >
                    <option value="">Any Available Doctor</option>
                    {doctors.map(doctor => (
                      <option key={doctor.id} value={doctor.id}>
                        Dr. {doctor.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Appointment Date *</label>
                  <input
                    type="date"
                    value={appointmentForm.appointment_date}
                    onChange={(e) => setAppointmentForm({...appointmentForm, appointment_date: e.target.value})}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Appointment Time *</label>
                  <input
                    type="time"
                    value={appointmentForm.appointment_time}
                    onChange={(e) => setAppointmentForm({...appointmentForm, appointment_time: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Reason for Visit *</label>
                  <textarea
                    value={appointmentForm.reason}
                    onChange={(e) => setAppointmentForm({...appointmentForm, reason: e.target.value})}
                    placeholder="Describe your symptoms or reason for visit"
                    rows="3"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Additional Notes</label>
                  <textarea
                    value={appointmentForm.notes}
                    onChange={(e) => setAppointmentForm({...appointmentForm, notes: e.target.value})}
                    placeholder="Any additional information"
                    rows="2"
                  />
                </div>
                <div className="modal-actions">
                  <button type="button" className="btn-secondary" onClick={() => setShowBookAppointmentModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    Book Appointment
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MigrantWorkerDashboard;
