// hooks/useAuth.js
import { useState } from 'react';
import { authService } from '../services/authService';

export const useAuth = () => {
  const [user, setUser] = useState(null);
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
      setUser(data.user || null);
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
      const data = await authService.register(userData);
      return data;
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
      const data = await authService.verifyEmail(token);
      return data;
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
      const data = await authService.requestPasswordReset(email);
      return data;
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
      const data = await authService.resetPassword(code, newPassword);
      return data;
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
      localStorage.removeItem('token');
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

/*
// hooks/useAuth.js

export const useAuth = () => {
  const login = async (email, password) => {
    // POST /auth/login
  };

  const register = async (userData) => {
    // POST /auth/register
  };

  const verifyEmail = async (token) => {
    // POST /auth/verify-email
  };

  const requestPasswordReset = async (email) => {
    // POST /auth/forgot-password
  };

  const resetPassword = async (code, newPassword) => {
    // POST /auth/reset-password
  };

  const logout = () => {
    // remove token
  };

  return {
    login,
    register,
    verifyEmail,
    requestPasswordReset,
    resetPassword,
    logout
  };
};


backend:
POST /auth/login

POST /auth/register
POST /auth/verify-email

POST /auth/forgot-password
POST /auth/reset-password

POST /auth/logout
*/