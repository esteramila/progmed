// doctorService.js

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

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
    const response = await fetch(`${API_BASE_URL}/doctors`);
    return handleResponse(response);
  },

  // GET /doctors/:id
  getDoctor: async (id) => {
    const response = await fetch(`${API_BASE_URL}/doctors/${id}`);
    return handleResponse(response);
  },

  // POST /doctors
  createDoctor: async (doctorData) => {
    const response = await fetch(`${API_BASE_URL}/doctors`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(doctorData),
    });
    return handleResponse(response);
  },

  // PUT /doctors/:id
  updateDoctor: async (id, doctorData) => {
    const response = await fetch(`${API_BASE_URL}/doctors/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(doctorData),
    });
    return handleResponse(response);
  },

  // DELETE /doctors/:id
  deleteDoctor: async (id) => {
    const response = await fetch(`${API_BASE_URL}/doctors/${id}`, {
      method: 'DELETE',
    });
    return handleResponse(response);
  }
};