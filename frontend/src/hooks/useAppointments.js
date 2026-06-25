import { useState, useEffect, useCallback } from 'react';
import { appointmentService } from '../services/appoinmentService';

export const useAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // GET all appointments implementation
  const fetchAppointments = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await appointmentService.fetchAppointments();
      setAppointments(data);
    } catch (err) {
      setError(err.message || 'An error occurred while fetching appointments.');
    } finally {
      setLoading(false);
    }
  }, []);

  // GET appointments for a specific patient
  const getPatientAppointments = useCallback(async (patientId) => {
    setLoading(true);
    setError(null);
    try {
      const data = await appointmentService.fetchAppointmentsByPatient(patientId);
      // Update the state with the patient's specific appointments
      setAppointments(data); 
      return data;
    } catch (err) {
      setError(err.message || 'An error occurred while fetching patient appointments.');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // GET appointments for a specific doctor
  const getDoctorAppointments = useCallback(async (doctorId) => {
    setLoading(true);
    setError(null);
    try {
      const data = await appointmentService.fetchAppointmentsByDoctor(doctorId);
      // Update the state with the doctor's specific appointments
      setAppointments(data); 
      return data;
    } catch (err) {
      setError(err.message || 'An error occurred while fetching doctor appointments.');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch the initial application state map on mount
  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  // GET appointment by ID wrapper method
  const getAppointment = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      return await appointmentService.getAppointment(id);
    } catch (err) {
      setError(err.message || 'An error occurred while retrieving appointment details.');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // POST implementation with synchronous collection append optimization
  const createAppointment = useCallback(async (appointmentData) => {
    setLoading(true);
    setError(null);
    try {
      const newAppointment = await appointmentService.createAppointment(appointmentData);
      setAppointments((prevAppointments) => [...prevAppointments, newAppointment]);
      return newAppointment;
    } catch (err) {
      setError(err.message || 'An error occurred while scheduling the appointment.');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // PUT implementation with immutable configuration element updates
  const updateAppointment = useCallback(async (id, appointmentData) => {
    setLoading(true);
    setError(null);
    try {
      const updatedAppointment = await appointmentService.updateAppointment(id, appointmentData);
      setAppointments((prevAppointments) =>
        prevAppointments.map((apt) => (apt.id === id ? updatedAppointment : apt))
      );
      return updatedAppointment;
    } catch (err) {
      setError(err.message || 'An error occurred while modifying the appointment.');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // DELETE implementation with instant filtering transformation sequence
  const cancelAppointment = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      await appointmentService.cancelAppointment(id);
      setAppointments((prevAppointments) => prevAppointments.filter((apt) => apt.id !== id));
    } catch (err) {
      setError(err.message || 'An error occurred while deleting the appointment.');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    appointments,
    loading,
    error,
    refreshAppointments: fetchAppointments, // Exposed helper to re-fetch on demand
    getAppointment,
    getPatientAppointments,
    getDoctorAppointments,
    createAppointment,
    updateAppointment,
    cancelAppointment
  };
};
