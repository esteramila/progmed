const API_BASE_URL = 'http://localhost:5003';

// Helper function to grab the token and build the headers
const getAuthHeaders = () => {
  const storedData = localStorage.getItem('userToken'); 
  let actualToken = '';

  // If the data exists, parse it and extract the token string
  if (storedData) {
    try {
      const parsedData = JSON.parse(storedData);
      // NOTE: Ensure 'token' matches the exact key your backend sends!
      // Sometimes backends send 'accessToken' or 'jwt' instead.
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