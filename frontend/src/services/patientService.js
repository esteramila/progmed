// patientService.js
const API_URL = '/patients'; 

export const patientService = {
  // GET /patients
  getAll: async () => {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error('Failed to fetch patients list.');
    }
    return response.json();
  },

  // GET /patients/:id
  getById: async (id) => {
    const response = await fetch(`${API_URL}/${id}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch details for patient ID: ${id}`);
    }
    return response.json();
  },

  // POST /patients
  create: async (patientData) => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(patientData),
    });
    if (!response.ok) {
      throw new Error('Failed to register new patient.');
    }
    return response.json();
  },

  // PUT /patients/:id
  update: async (id, patientData) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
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
    });
    if (!response.ok) {
      throw new Error(`Failed to delete patient ID: ${id}`);
    }
    return response.json();
  }
};