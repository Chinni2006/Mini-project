import { useState, useEffect } from 'react';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import MigrantWorkerDashboard from './pages/MigrantWorkerDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import { getCurrentUser, api } from './services/api';

function App() {
  const [user, setUser] = useState(null);
  const [language, setLanguage] = useState('en');

  // Check for stored user on mount
  useEffect(() => {
    const storedUser = getCurrentUser();
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  const handleLogout = () => {
    api.logout();
    setUser(null);
  };

  // Show different dashboard based on user role
  const renderDashboard = () => {
    if (user.role === 'migrant_worker') {
      return <MigrantWorkerDashboard user={user} onLogout={handleLogout} language={language} setLanguage={setLanguage} />;
    } else if (user.role === 'doctor') {
      return <DoctorDashboard user={user} onLogout={handleLogout} language={language} setLanguage={setLanguage} />;
    }
    // Admins get the management dashboard
    return <Dashboard user={user} onLogout={handleLogout} language={language} setLanguage={setLanguage} />;
  };

  return (
    <div className="app">
      {!user ? (
        <LoginPage onLogin={setUser} language={language} setLanguage={setLanguage} />
      ) : (
        renderDashboard()
      )}
    </div>
  );
}

export default App;
