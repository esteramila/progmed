const API_BASE_URL = 'http://localhost:5003';

export const authService = {
  /**
   * POST /auth/login
   */
  login: async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Login failed');
    }

    return await response.json();
  },

  /**
   * POST /auth/register
   */
  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Registration failed');
    }
    return response.json();
  },

  /**
   * POST /auth/logout
   */
  logout: async () => {
    const actualToken = localStorage.getItem('token'); 
    
    try {
      await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': actualToken ? `Bearer ${actualToken}` : ''
        },
      });
    } catch (error) {
      console.error('Backend logout call failed', error);
    } 
  }
};