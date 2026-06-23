// useDoctors.js
import { useState, useEffect, useCallback } from 'react';
import { doctorService } from './doctorService';

export const useDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // GET /doctors implementation (internal load trigger)
  const loadDoctors = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await doctorService.fetchDoctors();
      setDoctors(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch doctors.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch all doctors when the consuming component mounts
  useEffect(() => {
    loadDoctors();
  }, [loadDoctors]);

  // GET /doctors/:id
  const getDoctor = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      return await doctorService.getDoctor(id);
    } catch (err) {
      setError(err.message || `Failed to fetch doctor with ID: ${id}`);
      console.error(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // POST /doctors
  const createDoctor = useCallback(async (doctorData) => {
    setLoading(true);
    setError(null);
    try {
      const newDoctor = await doctorService.createDoctor(doctorData);
      // Synchronize state locally
      setDoctors((prev) => [...prev, newDoctor]);
      return newDoctor;
    } catch (err) {
      setError(err.message || 'Failed to create doctor profile.');
      console.error(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // PUT /doctors/:id
  const updateDoctor = useCallback(async (id, doctorData) => {
    setLoading(true);
    setError(null);
    try {
      const updatedDoctor = await doctorService.updateDoctor(id, doctorData);
      // Synchronize state locally
      setDoctors((prev) =>
        prev.map((doc) => (doc.id === id ? updatedDoctor : doc))
      );
      return updatedDoctor;
    } catch (err) {
      setError(err.message || 'Failed to update doctor profile.');
      console.error(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // DELETE /doctors/:id
  const deleteDoctor = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      await doctorService.deleteDoctor(id);
      // Synchronize state locally
      setDoctors((prev) => prev.filter((doc) => doc.id !== id));
    } catch (err) {
      setError(err.message || 'Failed to delete doctor profile.');
      console.error(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    doctors,
    loading,
    error,
    getDoctor,
    createDoctor,
    updateDoctor,
    deleteDoctor,
    refreshDoctors: loadDoctors // optional utility to trigger manuals pulls
  };
};

// CRUD for Doctors

/*
 returns:
const {
  doctors,
  loading,
  getDoctor,
  createDoctor,
  updateDoctor, // including availability, serviceTypes, and personalInfo
  deleteDoctor
} = useDoctors();

inside:
fetchDoctors()  -> GET /doctors
getDoctor(id)   -> GET /doctors/:id
createDoctor()  -> POST /doctors
updateDoctor()  -> PUT /doctors/:id
deleteDoctor()  -> DELETE /doctors/:id
*/ 