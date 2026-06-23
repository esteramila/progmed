const BASE_URL = '/appointments';

export const appointmentService = {
  /**
   * GET /appointments
   */
  async fetchAppointments() {
    const response = await fetch(BASE_URL);
    if (!response.ok) {
      throw new Error('Failed to fetch appointments list.');
    }
    return response.json();
  },

  /**
   * GET /appointments/:id
   */
  async getAppointment(id) {
    const response = await fetch(`${BASE_URL}/${id}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch appointment with ID: ${id}`);
    }
    return response.json();
  },

  /**
   * POST /appointments
   */
  async createAppointment(appointmentData) {
    const response = await fetch(BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(appointmentData),
    });
    if (!response.ok) {
      throw new Error('Failed to create a new appointment.');
    }
    return response.json();
  },

  /**
   * PUT /appointments/:id
   */
  async updateAppointment(id, appointmentData) {
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(appointmentData),
    });
    if (!response.ok) {
      throw new Error(`Failed to update appointment with ID: ${id}`);
    }
    return response.json();
  },

  /**
   * DELETE /appointments/:id
   */
  async cancelAppointment(id) {
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error(`Failed to cancel appointment with ID: ${id}`);
    }
    return response.json();
  }
};