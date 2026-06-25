const API_URL = 'http://localhost:5003/patients'; 

// Helper function to grab the token and build the headers
const getAuthHeaders = () => {
  const storedData = localStorage.getItem('userToken'); 
  let actualToken = '';

  // If the data exists, parse it and extract the token string
  if (storedData) {
    try {
      const parsedData = JSON.parse(storedData);
      actualToken = parsedData.token; 
    } catch (error) {
      console.error("Failed to parse auth token from local storage:", error);
    }
  }

  return {
    'Content-Type': 'application/json',
    'Authorization': actualToken ? `Bearer ${actualToken}` : ''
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