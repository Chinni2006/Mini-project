const API_BASE_URL = 'http://localhost:3000/api';

// Store current user info
let currentUser = null;

export const setCurrentUser = (user) => {
  currentUser = user;
  if (user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
  } else {
    localStorage.removeItem('currentUser');
  }
};

export const getCurrentUser = () => {
  if (!currentUser) {
    const stored = localStorage.getItem('currentUser');
    if (stored) {
      currentUser = JSON.parse(stored);
    }
  }
  return currentUser;
};

const getHeaders = () => {
  const headers = { 'Content-Type': 'application/json' };
  const user = getCurrentUser();
  if (user) {
    headers['X-User-Id'] = user.id;
    headers['X-User-Role'] = user.role;
    if (user.district) {
      headers['X-User-District'] = user.district;
    }
  }
  return headers;
};

export const api = {
  // Auth endpoints
  login: async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    if (data.user) {
      setCurrentUser(data.user);
    }
    return data;
  },

  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    const data = await response.json();
    if (data.user) {
      setCurrentUser(data.user);
    }
    return data;
  },

  logout: () => {
    setCurrentUser(null);
  },

  // Migrant endpoints
  getMigrants: async () => {
    const response = await fetch(`${API_BASE_URL}/migrants`, {
      headers: getHeaders()
    });
    return response.json();
  },

  createMigrant: async (migrantData) => {
    const response = await fetch(`${API_BASE_URL}/migrants`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(migrantData)
    });
    return response.json();
  },

  getMigrantById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/migrants/${id}`, {
      headers: getHeaders()
    });
    return response.json();
  },

  // Health record endpoints
  getRecordsByMigrant: async (migrantId) => {
    const response = await fetch(`${API_BASE_URL}/records/migrant/${migrantId}`, {
      headers: getHeaders()
    });
    return response.json();
  },

  createHealthRecord: async (recordData) => {
    const response = await fetch(`${API_BASE_URL}/records`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(recordData)
    });
    return response.json();
  },

  // Analytics endpoint
  getAnalytics: async () => {
    const response = await fetch(`${API_BASE_URL}/analytics`, {
      headers: getHeaders()
    });
    return response.json();
  },

  // Users endpoint
  getAllUsers: async () => {
    const response = await fetch(`${API_BASE_URL}/users`, {
      headers: getHeaders()
    });
    return response.json();
  },

  getUsersByRole: async (role) => {
    const response = await fetch(`${API_BASE_URL}/users/role/${role}`, {
      headers: getHeaders()
    });
    return response.json();
  },

  // Appointment endpoints
  createAppointment: async (appointmentData) => {
    const response = await fetch(`${API_BASE_URL}/appointments`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(appointmentData)
    });
    return response.json();
  },

  getAppointmentsByPatient: async (patientId) => {
    const response = await fetch(`${API_BASE_URL}/appointments/patient/${patientId}`, {
      headers: getHeaders()
    });
    return response.json();
  },

  getAppointmentsByDoctor: async (doctorId) => {
    const response = await fetch(`${API_BASE_URL}/appointments/doctor/${doctorId}`, {
      headers: getHeaders()
    });
    return response.json();
  },

  getAllAppointments: async () => {
    const response = await fetch(`${API_BASE_URL}/appointments`, {
      headers: getHeaders()
    });
    return response.json();
  },

  updateAppointmentStatus: async (id, status) => {
    const response = await fetch(`${API_BASE_URL}/appointments/${id}/status`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify({ status })
    });
    return response.json();
  },

  deleteAppointment: async (id) => {
    const response = await fetch(`${API_BASE_URL}/appointments/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    return response.json();
  }
};
