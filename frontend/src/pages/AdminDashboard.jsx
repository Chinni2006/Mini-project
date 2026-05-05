import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { api } from '../services/api';
import { translations } from '../i18n/translations';

function AdminDashboard({ user, onLogout, language, setLanguage }) {
  const [activeTab, setActiveTab] = useState('users');
  const [searchQuery, setSearchQuery] = useState('');
  const [stats, setStats] = useState({
    totalMigrants: 0,
    totalDoctors: 0,
    totalAppointments: 0,
    pendingAppointments: 0
  });
  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'Test Migrant 100216',
      role: 'migrant',
      appId: 'MW5E54C3ED',
      email: 'test_migrant_100216@example.com',
      phone: '+1234567216',
      address: '123 Test St, City 100216',
      bloodGroup: 'O+',
      joinedDate: '11/20/2025'
    }
  ]);
  const [migrants, setMigrants] = useState([]);
  const [healthRecords, setHealthRecords] = useState([]);
  const t = translations[language];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const migrantsData = await api.getMigrants();
      const analyticsData = await api.getAnalytics();
      const recordsData = await api.getAllRecords();
      
      setMigrants(migrantsData.migrants || []);
      setHealthRecords(recordsData.records || []);
      
      setStats({
        totalMigrants: analyticsData.totalMigrants || 0,
        totalDoctors: 5, // Mock data
        totalAppointments: 4, // Mock data
        pendingAppointments: 1 // Mock data
      });

      // Convert migrants to users format
      const migrantUsers = (migrantsData.migrants || []).map(m => ({
        id: m.id,
        name: m.name,
        role: 'migrant',
        appId: m.unique_id,
        email: `${m.unique_id.toLowerCase()}@example.com`,
        phone: m.contact || 'N/A',
        address: `${m.native_state}, India`,
        bloodGroup: 'N/A',
        joinedDate: new Date(m.created_at).toLocaleDateString()
      }));

      setUsers([...users, ...migrantUsers]);
    } catch (error) {
      console.error('Failed to load data:', error);
    }
  };

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.appId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="dashboard">
      <Navbar user={user} onLogout={onLogout} language={language} setLanguage={setLanguage} />
      
      <div className="admin-dashboard-content">
        {/* Header */}
        <div className="admin-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p className="admin-welcome">Welcome, {user.name} - ID: <span>A01C1C7C02</span></p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="admin-stats-grid">
          <div className="admin-stat-card blue-stat">
            <div className="stat-content">
              <div>
                <p className="stat-label">Total Migrants</p>
                <h2 className="stat-value">{stats.totalMigrants}</h2>
              </div>
              <div className="stat-icon-large">👥</div>
            </div>
          </div>

          <div className="admin-stat-card green-stat">
            <div className="stat-content">
              <div>
                <p className="stat-label">Total Doctors</p>
                <h2 className="stat-value">{stats.totalDoctors}</h2>
              </div>
              <div className="stat-icon-large">👨‍⚕️</div>
            </div>
          </div>

          <div className="admin-stat-card purple-stat">
            <div className="stat-content">
              <div>
                <p className="stat-label">Total Appointments</p>
                <h2 className="stat-value">{stats.totalAppointments}</h2>
              </div>
              <div className="stat-icon-large">📅</div>
            </div>
          </div>

          <div className="admin-stat-card orange-stat">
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
        <div className="admin-tabs">
          <button 
            className={`admin-tab-btn ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            All Users
          </button>
          <button 
            className={`admin-tab-btn ${activeTab === 'appointments' ? 'active' : ''}`}
            onClick={() => setActiveTab('appointments')}
          >
            Appointments
          </button>
          <button 
            className={`admin-tab-btn ${activeTab === 'records' ? 'active' : ''}`}
            onClick={() => setActiveTab('records')}
          >
            Health Records
          </button>
        </div>

        {/* Content Area */}
        <div className="admin-content-area">
          {activeTab === 'users' && (
            <div className="users-section">
              <h2>All Users</h2>
              
              {/* Search Bar */}
              <div className="search-container">
                <input
                  type="text"
                  className="search-input"
                  placeholder="🔍 Search by name, email, or App ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Users List */}
              <div className="users-list">
                {filteredUsers.map((user) => (
                  <div key={user.id} className="user-card">
                    <div className="user-header">
                      <div>
                        <h3>{user.name}</h3>
                        <span className="role-badge">{user.role}</span>
                      </div>
                    </div>
                    <div className="user-details">
                      <p><strong>App ID:</strong> {user.appId}</p>
                      <p><strong>Email:</strong> {user.email}</p>
                      <p><strong>Phone:</strong> {user.phone}</p>
                      <p><strong>Address:</strong> {user.address}</p>
                      <p><strong>Blood Group:</strong> {user.bloodGroup}</p>
                      <p><strong>Joined:</strong> {user.joinedDate}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'appointments' && (
            <div className="appointments-section">
              <h2>All Appointments</h2>
              <div className="empty-state">
                <p>No appointments scheduled yet</p>
                <p className="empty-subtitle">Appointments will appear here once scheduled</p>
              </div>
            </div>
          )}

          {activeTab === 'records' && (
            <div className="records-section">
              <h2>All Health Records</h2>
              <div className="records-grid">
                {healthRecords.length === 0 ? (
                  <div className="empty-state">
                    <p>No health records found</p>
                  </div>
                ) : (
                  healthRecords.map((record) => (
                    <div key={record.id} className="admin-record-card">
                      <h3>{record.disease}</h3>
                      <p><strong>Patient:</strong> {record.migrant_name || 'Unknown'}</p>
                      <p><strong>Date:</strong> {new Date(record.diagnosis_date).toLocaleDateString()}</p>
                      <p><strong>Treatment:</strong> {record.treatment}</p>
                      {record.notes && <p><strong>Notes:</strong> {record.notes}</p>}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
