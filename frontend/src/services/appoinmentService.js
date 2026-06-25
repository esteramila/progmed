const BASE_URL = 'http://localhost:5003/appointments';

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

// Helper function to handle common HTTP errors
const handleErrors = (response, defaultErrorMessage) => {
  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Your session has expired. Please log in again.');
    }
    throw new Error(defaultErrorMessage);
  }
};

export const appointmentService = {
  
  /**
   * GET /appointments
   */
  async fetchAppointments() {
    const response = await fetch(BASE_URL, {
      method: 'GET', // Explicitly state the method
      headers: getAuthHeaders(),
    });
    
    handleErrors(response, 'Failed to fetch appointments list.');
    return response.json();
  },

  /**
   * GET /appointments/patient/:patientId
   */
  async fetchAppointmentsByPatient(patientId) {
    const response = await fetch(`${BASE_URL}/patient/${patientId}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    
    handleErrors(response, `Failed to fetch appointments for patient ID: ${patientId}`);
    return response.json();
  },

  /**
   * GET /appointments/doctor/:doctorId
   */
  async fetchAppointmentsByDoctor(doctorId) {
    const response = await fetch(`${BASE_URL}/doctor/${doctorId}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    
    handleErrors(response, `Failed to fetch appointments for doctor ID: ${doctorId}`);
    return response.json();
  },

  /**
   * GET /appointments/:id
   */
  async getAppointment(id) {
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    
    handleErrors(response, `Failed to fetch appointment with ID: ${id}`);
    return response.json();
  },

  /**
   * POST /appointments
   */
  async createAppointment(appointmentData) {
    const response = await fetch(BASE_URL, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(appointmentData),
    });
    
    handleErrors(response, 'Failed to create a new appointment.');
    return response.json();
  },

  /**
   * PUT /appointments/:id
   */
  async updateAppointment(id, appointmentData) {
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(appointmentData),
    });
    
    handleErrors(response, `Failed to update appointment with ID: ${id}`);
    return response.json();
  },

  /**
   * DELETE /appointments/:id
   */
  async cancelAppointment(id) {
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    
    handleErrors(response, `Failed to cancel appointment with ID: ${id}`);
    
    // Check if the DELETE response has content before parsing JSON
    // (Some backends return 204 No Content for deletes)
    if (response.status === 204) {
      return null; 
    }
    return response.json();
  }
};