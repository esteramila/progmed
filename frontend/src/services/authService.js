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

    const data = await response.json();

    // THIS IS THE CRITICAL MISSING PIECE
    // We stringify the ENTIRE 'data' object so the RouteGuard can read data.user.role
    localStorage.setItem('userToken', JSON.stringify(data));

    return data;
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
   * POST /auth/verify-email
   */
  verifyEmail: async (token) => {
    const response = await fetch(`${API_BASE_URL}/auth/verify-email`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }), // or code, based on backend expectancies
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Verification failed');
    }
    return response.json();
  },

  /**
   * POST /auth/forgot-password
   */
  requestPasswordReset: async (email) => {
    const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to request reset code');
    }
    return response.json();
  },

  /**
   * POST /auth/reset-password
   */
  resetPassword: async (code, newPassword) => {
    const response = await fetch(`${API_BASE_URL}/auth/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, newPassword }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Password reset failed');
    }
    return response.json();
  },

  /**
   * POST /auth/logout
   */
  logout: async () => {
    const storedData = localStorage.getItem('userToken');
    let actualToken = '';
    
    if (storedData) {
      try {
        actualToken = JSON.parse(storedData).token;
      } catch (error) {}
    }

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
    } finally {
      // CRITICAL: Always wipe the frontend storage regardless of backend success!
      localStorage.removeItem('userToken'); 
    }
  }
};