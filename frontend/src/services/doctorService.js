const API_BASE_URL = 'http://localhost:5003';

// Helper function to grab the token and build the headers
const getAuthHeaders = () => {
  // Grab the clean token string directly from storage
  const token = localStorage.getItem('token'); 

  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

/**
 * Helper function to handle response verification and JSON parsing
 */
const handleResponse = async (response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
  }
  return response.json();
};

export const doctorService = {
  // GET /doctors
  fetchDoctors: async () => {
    const response = await fetch(`${API_BASE_URL}/doctors`, {
      method: 'GET',
      headers: getAuthHeaders(), 
    });
    return handleResponse(response);
  },

  // GET /doctors/:id
  getDoctor: async (id) => {
    const response = await fetch(`${API_BASE_URL}/doctors/${id}`, {
      method: 'GET',
      headers: getAuthHeaders(), 
    });
    return handleResponse(response);
  },

  // POST /doctors
  createDoctor: async (doctorData) => {
    const response = await fetch(`${API_BASE_URL}/doctors`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(doctorData),
    });
    return handleResponse(response);
  },

  // PUT /doctors/:id
  updateDoctor: async (id, doctorData) => {
    const response = await fetch(`${API_BASE_URL}/doctors/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(doctorData),
    });
    return handleResponse(response);
  },

  // DELETE /doctors/:id
  deleteDoctor: async (id) => {
    const response = await fetch(`${API_BASE_URL}/doctors/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  }
};