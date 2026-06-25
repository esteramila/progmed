import { useState } from 'react';
import { authService } from '../services/authService';

export const useAuth = () => {
  // Initialize state directly from localStorage so the user is available immediately on reload
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('userProfile');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const data = await authService.login(email, password);
      
      if (data.token) {
        localStorage.setItem('token', data.token);
      }
      
      // Save the user object to localStorage so Settings.jsx can find it!
      if (data.user) {
        localStorage.setItem('userProfile', JSON.stringify(data.user));
        setUser(data.user);
      }
      
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    setLoading(true);
    setError(null);
    try {
      return await authService.register(userData);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const verifyEmail = async (token) => {
    setLoading(true);
    setError(null);
    try {
      return await authService.verifyEmail(token);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const requestPasswordReset = async (email) => {
    setLoading(true);
    setError(null);
    try {
      return await authService.requestPasswordReset(email);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (code, newPassword) => {
    setLoading(true);
    setError(null);
    try {
      return await authService.resetPassword(code, newPassword);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await authService.logout();
    } finally {
      // Clean up EVERYTHING on logout
      localStorage.removeItem('token');
      localStorage.removeItem('userProfile');
      setUser(null);
      setLoading(false);
    }
  };

  return {
    user,
    loading,
    error,
    login,
    register,
    verifyEmail,
    requestPasswordReset,
    resetPassword,
    logout
  };
};