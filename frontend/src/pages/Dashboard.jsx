import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import MigrantForm from '../components/MigrantForm';
import HealthRecordForm from '../components/HealthRecordForm';
import AnalyticsCard from '../components/AnalyticsCard';
import { api } from '../services/api';

function Dashboard({ user, onLogout, language, setLanguage }) {
  const [migrants, setMigrants] = useState([]);
  const [selectedMigrant, setSelectedMigrant] = useState(null);
  const [healthRecords, setHealthRecords] = useState([]);
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    loadMigrants();
    loadAnalytics();
  }, []);

  useEffect(() => {
    if (selectedMigrant) {
      loadHealthRecords(selectedMigrant.id);
    }
  }, [selectedMigrant]);

  const loadMigrants = async () => {
    try {
      const data = await api.getMigrants();
      setMigrants(data.migrants || []);
    } catch (error) {
      console.error('Failed to load migrants:', error);
    }
  };

  const loadHealthRecords = async (migrantId) => {
    try {
      const data = await api.getRecordsByMigrant(migrantId);
      setHealthRecords(data.records || []);
    } catch (error) {
      console.error('Failed to load health records:', error);
    }
  };

  const loadAnalytics = async () => {
    try {
      const data = await api.getAnalytics();
      setAnalytics(data);
    } catch (error) {
      console.error('Failed to load analytics:', error);
    }
  };

  const handleMigrantCreated = () => {
    loadMigrants();
    loadAnalytics();
  };

  const handleRecordCreated = () => {
    if (selectedMigrant) {
      loadHealthRecords(selectedMigrant.id);
    }
    loadAnalytics();
  };

  return (
    <div className="dashboard">
      <Navbar user={user} onLogout={onLogout} language={language} setLanguage={setLanguage} />
      
      <div className="dashboard-content">
        <div className="left-panel">
          <MigrantForm onMigrantCreated={handleMigrantCreated} language={language} />
          
          <div className="card">
            <h2>Registered Migrants ({migrants.length})</h2>
            <div className="migrant-list">
              {migrants.length === 0 ? (
                <div className="empty-state">
                  <p>No migrants registered yet</p>
                </div>
              ) : (
                migrants.map((migrant) => (
                  <div
                    key={migrant.id}
                    className={`migrant-item ${selectedMigrant?.id === migrant.id ? 'selected' : ''}`}
                    onClick={() => setSelectedMigrant(migrant)}
                  >
                    <h3>{migrant.name}</h3>
                    <p>ID: {migrant.unique_id} | Age: {migrant.age} | Gender: {migrant.gender}</p>
                    <p>State: {migrant.native_state} | Language: {migrant.language}</p>
                    <p>Contact: {migrant.contact}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="right-panel">
          {analytics && (
            <div className="analytics-grid">
              <AnalyticsCard 
                title="Total Migrants" 
                value={analytics.totalMigrants} 
                color="purple"
              />
              <AnalyticsCard 
                title="Health Records" 
                value={analytics.totalRecords} 
                color="green"
              />
            </div>
          )}

          <HealthRecordForm 
            migrantId={selectedMigrant?.id} 
            onRecordCreated={handleRecordCreated}
            language={language}
          />

          <div className="card">
            <h2>Health Records {selectedMigrant ? `for ${selectedMigrant.name}` : ''}</h2>
            <div className="records-list">
              {!selectedMigrant ? (
                <div className="empty-state">
                  <p>Select a migrant to view health records</p>
                </div>
              ) : healthRecords.length === 0 ? (
                <div className="empty-state">
                  <p>No health records found</p>
                </div>
              ) : (
                healthRecords.map((record) => (
                  <div key={record.id} className="record-item">
                    <h4>{record.disease}</h4>
                    <p className="date">Diagnosed: {new Date(record.diagnosis_date).toLocaleDateString()}</p>
                    {record.treatment && <p><strong>Treatment:</strong> {record.treatment}</p>}
                    {record.follow_up_date && (
                      <p><strong>Follow-up:</strong> {new Date(record.follow_up_date).toLocaleDateString()}</p>
                    )}
                    {record.notes && <p><strong>Notes:</strong> {record.notes}</p>}
                  </div>
                ))
              )}
            </div>
          </div>

          {analytics && analytics.topDiseases && analytics.topDiseases.length > 0 && (
            <div className="card">
              <h2>Top Diseases</h2>
              <ul className="disease-list">
                {analytics.topDiseases.map((disease, index) => (
                  <li key={index} className="disease-item">
                    <span className="disease-name">{disease.disease}</span>
                    <span className="disease-count">{disease.count}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
