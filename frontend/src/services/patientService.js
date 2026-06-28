const API_URL = 'http://localhost:5003/patients'; 

// Helper function to grab the token and build the headers
const getAuthHeaders = () => {
  // Grab the clean token string directly from storage
  const token = localStorage.getItem('token'); 

  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

export const patientService = {
  // GET /patients
  getAll: async () => {
    const response = await fetch(API_URL, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    
    if (!response.ok) {
      if (response.status === 401) {
        // Optional: Handle token expiration (e.g., redirect to login)
        console.error("Authentication failed. Token might be missing or expired.");
      }
      throw new Error('Failed to fetch patients list.');
    }
    
    return response.json();
  },

  // GET /patients/:id
  getById: async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error(`Failed to fetch patient ${id}.`);
    return response.json();
  },

  // POST /patients
  create: async (patientData) => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(patientData),
    });
    if (!response.ok) throw new Error('Failed to create patient.');
    return response.json();
  },

  // PUT /patients/:id
  update: async (id, patientData) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(patientData),
    });
    if (!response.ok) {
      throw new Error(`Failed to update details for patient ID: ${id}`);
    }
    return response.json();
  },

  // DELETE /patients/:id
  delete: async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    if (!response.ok) {
      throw new Error(`Failed to delete patient ID: ${id}`);
    }
    return response.json();
  }
};