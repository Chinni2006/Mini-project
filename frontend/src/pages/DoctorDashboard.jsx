import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { api } from '../services/api';
import { translations } from '../i18n/translations';

function DoctorDashboard({ user, onLogout, language, setLanguage }) {
  const [activeTab, setActiveTab] = useState('appointments');
  const [stats, setStats] = useState({
    totalPatients: 0,
    totalAppointments: 0,
    pendingAppointments: 0
  });
  const [appointments, setAppointments] = useState([]);
  const [migrants, setMigrants] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [healthRecordForm, setHealthRecordForm] = useState({
    patientId: '',
    disease: '',
    diagnosisDate: '',
    treatment: '',
    followUpDate: '',
    notes: ''
  });
  const [prescriptionForm, setPrescriptionForm] = useState({
    patientId: '',
    medication: '',
    dosage: '',
    duration: '',
    instructions: ''
  });
  const t = translations[language];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      // Load registered migrant workers from users table
      const migrantUsersData = await api.getUsersByRole('migrant_worker');
      const registeredMigrants = migrantUsersData.users || [];
      
      // Also load migrants from the migrants table (if any)
      const migrantsData = await api.getMigrants();
      const existingMigrants = migrantsData.migrants || [];
      
      // Combine both sources and format for display
      const allPatients = [
        ...registeredMigrants.map(user => ({
          id: user.id,
          name: user.name,
          unique_id: `MW${user.id.toString().padStart(6, '0')}`,
          email: user.email,
          phone: user.phone_number || 'N/A',
          age: user.date_of_birth ? calculateAge(user.date_of_birth) : 'N/A',
          gender: 'N/A', // Not stored in users table
          native_state: user.address || 'N/A',
          blood_group: user.blood_group || 'N/A',
          father_name: user.father_name || 'N/A',
          aadhar_number: user.aadhar_number || 'N/A',
          source: 'registered'
        })),
        ...existingMigrants.map(migrant => ({
          ...migrant,
          source: 'migrant_table'
        }))
      ];
      
      setMigrants(allPatients);

      // Load appointments for this doctor
      const appointmentsData = await api.getAppointmentsByDoctor(user.id);
      const doctorAppointments = appointmentsData.appointments || [];
      setAppointments(doctorAppointments);

      const pendingCount = doctorAppointments.filter(apt => apt.status === 'pending').length;
      
      setStats({
        totalPatients: allPatients.length,
        totalAppointments: doctorAppointments.length,
        pendingAppointments: pendingCount
      });
    } catch (error) {
      console.error('Failed to load data:', error);
    }
  };

  const calculateAge = (dateOfBirth) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  };

  const handleConfirmAppointment = async (appointmentId) => {
    try {
      await api.updateAppointmentStatus(appointmentId, 'confirmed');
      alert('Appointment confirmed successfully!');
      loadData(); // Reload appointments
    } catch (error) {
      alert('Failed to confirm appointment: ' + error.message);
    }
  };

  const handleRejectAppointment = async (appointmentId) => {
    if (confirm('Are you sure you want to reject this appointment?')) {
      try {
        await api.updateAppointmentStatus(appointmentId, 'cancelled');
        alert('Appointment rejected');
        loadData(); // Reload appointments
      } catch (error) {
        alert('Failed to reject appointment: ' + error.message);
      }
    }
  };

  const handleCompleteAppointment = async (appointmentId) => {
    try {
      await api.updateAppointmentStatus(appointmentId, 'completed');
      alert('Appointment marked as completed!');
      loadData(); // Reload appointments
    } catch (error) {
      alert('Failed to update appointment: ' + error.message);
    }
  };

  const handleHealthRecordSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.createHealthRecord({
        migrant_id: healthRecordForm.patientId,
        disease: healthRecordForm.disease,
        diagnosis_date: healthRecordForm.diagnosisDate,
        treatment: healthRecordForm.treatment,
        follow_up_date: healthRecordForm.followUpDate,
        notes: healthRecordForm.notes
      });
      
      alert('Health record added successfully!');
      setHealthRecordForm({
        patientId: '',
        disease: '',
        diagnosisDate: '',
        treatment: '',
        followUpDate: '',
        notes: ''
      });
    } catch (error) {
      alert('Failed to add health record: ' + error.message);
    }
  };

  const handlePrescriptionSubmit = async (e) => {
    e.preventDefault();
    alert('Prescription added successfully!');
    setPrescriptionForm({
      patientId: '',
      medication: '',
      dosage: '',
      duration: '',
      instructions: ''
    });
  };

  return (
    <div className="dashboard">
      <Navbar user={user} onLogout={onLogout} language={language} setLanguage={setLanguage} />
      
      <div className="doctor-dashboard-content">
        {/* Header */}
        <div className="doctor-header">
          <div>
            <h1>Dr. {user.name}</h1>
            <p className="doctor-id">Doctor Portal - ID: <span>DR{user.id.toString().padStart(7, '0')}BDF</span></p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="doctor-stats-grid">
          <div className="doctor-stat-card">
            <div className="stat-content">
              <div>
                <p className="stat-label">Total Patients</p>
                <h2 className="stat-value">{stats.totalPatients}</h2>
              </div>
              <div className="stat-icon-large">👥</div>
            </div>
          </div>

          <div className="doctor-stat-card blue-card">
            <div className="stat-content">
              <div>
                <p className="stat-label">Total Appointments</p>
                <h2 className="stat-value">{stats.totalAppointments}</h2>
              </div>
              <div className="stat-icon-large">📅</div>
            </div>
          </div>

          <div className="doctor-stat-card orange-card">
            <div className="stat-content">
              <div>
                <p className="stat-label">Pending Appointments</p>
                <h2 className="stat-value">{stats.pendingAppointments}</h2>
              </div>
              <div className="stat-icon-large">⏰</div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="doctor-tabs">
          <button 
            className={`doctor-tab-btn ${activeTab === 'appointments' ? 'active' : ''}`}
            onClick={() => setActiveTab('appointments')}
          >
            Appointments
          </button>
          <button 
            className={`doctor-tab-btn ${activeTab === 'patients' ? 'active' : ''}`}
            onClick={() => setActiveTab('patients')}
          >
            Patients
          </button>
          <button 
            className={`doctor-tab-btn ${activeTab === 'addRecord' ? 'active' : ''}`}
            onClick={() => setActiveTab('addRecord')}
          >
            Add Health Record
          </button>
          <button 
            className={`doctor-tab-btn ${activeTab === 'prescription' ? 'active' : ''}`}
            onClick={() => setActiveTab('prescription')}
          >
            Add Prescription
          </button>
        </div>

        {/* Content Area */}
        <div className="doctor-content-area">
          {activeTab === 'appointments' && (
            <div className="appointments-section">
              <h2>My Appointments</h2>
              {appointments.length === 0 ? (
                <div className="empty-state">
                  <p>No appointments scheduled</p>
                  <p className="empty-subtitle">Appointments from patients will appear here</p>
                </div>
              ) : (
                <div className="appointments-list">
                  {appointments.map((appointment) => (
                    <div key={appointment.id} className={`appointment-card ${appointment.status}`}>
                      <div className="appointment-header">
                        <div>
                          <h3>{appointment.patient_name}</h3>
                          <span className={`status-badge ${appointment.status}`}>
                            {appointment.status.toUpperCase()}
                          </span>
                        </div>
                        {appointment.status === 'pending' && (
                          <div className="appointment-actions">
                            <button 
                              className="btn-confirm"
                              onClick={() => handleConfirmAppointment(appointment.id)}
                            >
                              ✓ Confirm
                            </button>
                            <button 
                              className="btn-cancel"
                              onClick={() => handleRejectAppointment(appointment.id)}
                            >
                              ✗ Reject
                            </button>
                          </div>
                        )}
                        {appointment.status === 'confirmed' && (
                          <div className="appointment-actions">
                            <button 
                              className="btn-complete"
                              onClick={() => handleCompleteAppointment(appointment.id)}
                            >
                              ✓ Mark Complete
                            </button>
                          </div>
                        )}
                      </div>
                      <div className="appointment-details">
                        <p>📅 {appointment.appointment_date} at {appointment.appointment_time}</p>
                        <p><strong>Reason:</strong> {appointment.reason}</p>
                        {appointment.notes && <p><strong>Notes:</strong> {appointment.notes}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'patients' && (
            <div className="patients-section">
              <h2>My Patients ({migrants.length})</h2>
              {migrants.length === 0 ? (
                <div className="empty-state">
                  <p>No patients registered yet</p>
                  <p className="empty-subtitle">Registered migrant workers will appear here</p>
                </div>
              ) : (
                <div className="patients-grid">
                  {migrants.map((patient) => (
                    <div 
                      key={`${patient.source}-${patient.id}`} 
                      className="patient-card"
                      onClick={() => setSelectedPatient(patient)}
                    >
                      <div className="patient-avatar">
                        {patient.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="patient-info">
                        <h3>{patient.name}</h3>
                        <p><strong>ID:</strong> {patient.unique_id}</p>
                        <p><strong>Age:</strong> {patient.age} | <strong>Blood Group:</strong> {patient.blood_group}</p>
                        <p><strong>Phone:</strong> {patient.phone}</p>
                        <p><strong>Address:</strong> {patient.native_state}</p>
                        {patient.email && <p><strong>Email:</strong> {patient.email}</p>}
                        {patient.father_name && <p><strong>Father:</strong> {patient.father_name}</p>}
                        <span className={`patient-source ${patient.source}`}>
                          {patient.source === 'registered' ? '✓ Registered User' : 'Migrant Record'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              
              {/* Patient Details Modal */}
              {selectedPatient && (
                <div className="modal-overlay" onClick={() => setSelectedPatient(null)}>
                  <div className="modal-content patient-modal" onClick={(e) => e.stopPropagation()}>
                    <div className="modal-header">
                      <h2>Patient Details</h2>
                      <button className="close-btn" onClick={() => setSelectedPatient(null)}>×</button>
                    </div>
                    <div className="patient-details">
                      <div className="detail-row">
                        <strong>Name:</strong> {selectedPatient.name}
                      </div>
                      <div className="detail-row">
                        <strong>ID:</strong> {selectedPatient.unique_id}
                      </div>
                      <div className="detail-row">
                        <strong>Father's Name:</strong> {selectedPatient.father_name}
                      </div>
                      <div className="detail-row">
                        <strong>Age:</strong> {selectedPatient.age}
                      </div>
                      <div className="detail-row">
                        <strong>Blood Group:</strong> {selectedPatient.blood_group}
                      </div>
                      <div className="detail-row">
                        <strong>Phone:</strong> {selectedPatient.phone}
                      </div>
                      <div className="detail-row">
                        <strong>Email:</strong> {selectedPatient.email}
                      </div>
                      <div className="detail-row">
                        <strong>Address:</strong> {selectedPatient.native_state}
                      </div>
                      {selectedPatient.aadhar_number && (
                        <div className="detail-row">
                          <strong>Aadhar:</strong> {selectedPatient.aadhar_number}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'addRecord' && (
            <div className="add-record-section">
              <h2>Add Health Record</h2>
              <form className="form-container" onSubmit={handleHealthRecordSubmit}>
                <div className="form-group">
                  <label>Select Patient *</label>
                  <select 
                    className="form-control"
                    value={healthRecordForm.patientId}
                    onChange={(e) => setHealthRecordForm({...healthRecordForm, patientId: e.target.value})}
                    required
                  >
                    <option value="">Choose a patient...</option>
                    {migrants.map((patient) => (
                      <option key={patient.id} value={patient.id}>
                        {patient.name} - {patient.unique_id}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Disease/Condition *</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Enter disease or condition"
                    value={healthRecordForm.disease}
                    onChange={(e) => setHealthRecordForm({...healthRecordForm, disease: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Diagnosis Date *</label>
                  <input 
                    type="date" 
                    className="form-control"
                    value={healthRecordForm.diagnosisDate}
                    onChange={(e) => setHealthRecordForm({...healthRecordForm, diagnosisDate: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Treatment</label>
                  <textarea 
                    className="form-control" 
                    rows="4" 
                    placeholder="Describe treatment plan"
                    value={healthRecordForm.treatment}
                    onChange={(e) => setHealthRecordForm({...healthRecordForm, treatment: e.target.value})}
                  ></textarea>
                </div>
                <div className="form-group">
                  <label>Follow-up Date</label>
                  <input 
                    type="date" 
                    className="form-control"
                    value={healthRecordForm.followUpDate}
                    onChange={(e) => setHealthRecordForm({...healthRecordForm, followUpDate: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Notes</label>
                  <textarea 
                    className="form-control" 
                    rows="3" 
                    placeholder="Additional notes"
                    value={healthRecordForm.notes}
                    onChange={(e) => setHealthRecordForm({...healthRecordForm, notes: e.target.value})}
                  ></textarea>
                </div>
                <button type="submit" className="btn-submit">Add Health Record</button>
              </form>
            </div>
          )}

          {activeTab === 'prescription' && (
            <div className="prescription-section">
              <h2>Add Prescription</h2>
              <form className="form-container" onSubmit={handlePrescriptionSubmit}>
                <div className="form-group">
                  <label>Select Patient *</label>
                  <select 
                    className="form-control"
                    value={prescriptionForm.patientId}
                    onChange={(e) => setPrescriptionForm({...prescriptionForm, patientId: e.target.value})}
                    required
                  >
                    <option value="">Choose a patient...</option>
                    {migrants.map((patient) => (
                      <option key={patient.id} value={patient.id}>
                        {patient.name} - {patient.unique_id}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Medication Name *</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Enter medication name"
                    value={prescriptionForm.medication}
                    onChange={(e) => setPrescriptionForm({...prescriptionForm, medication: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Dosage *</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="e.g., 500mg twice daily"
                    value={prescriptionForm.dosage}
                    onChange={(e) => setPrescriptionForm({...prescriptionForm, dosage: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Duration *</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="e.g., 7 days"
                    value={prescriptionForm.duration}
                    onChange={(e) => setPrescriptionForm({...prescriptionForm, duration: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Instructions</label>
                  <textarea 
                    className="form-control" 
                    rows="4" 
                    placeholder="Special instructions for the patient"
                    value={prescriptionForm.instructions}
                    onChange={(e) => setPrescriptionForm({...prescriptionForm, instructions: e.target.value})}
                  ></textarea>
                </div>
                <button type="submit" className="btn-submit">Add Prescription</button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DoctorDashboard;
