// usePatients.js
import { useState, useCallback } from 'react';
import { patientService } from './patientService';

export const usePatients = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all patients: updates state array directly
  const fetchPatients = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await patientService.getAll();
      setPatients(data);
      return data;
    } catch (err) {
      setError(err.message || 'An error occurred while fetching patients.');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Get a single patient's details
  const getPatient = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const data = await patientService.getById(id);
      return data;
    } catch (err) {
      setError(err.message || `An error occurred while fetching patient ${id}.`);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Create a new patient: prepends/appends directly into list array state
  const createPatient = useCallback(async (patientData) => {
    setLoading(true);
    setError(null);
    try {
      const newPatient = await patientService.create(patientData);
      setPatients((prevPatients) => [...prevPatients, newPatient]);
      return newPatient;
    } catch (err) {
      setError(err.message || 'An error occurred while creating the patient profile.');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update a single patient record: maps changes down smoothly to match local state
  const updatePatient = useCallback(async (id, patientData) => {
    setLoading(true);
    setError(null);
    try {
      const updatedPatient = await patientService.update(id, patientData);
      setPatients((prevPatients) =>
        prevPatients.map((patient) => (patient.id === id ? updatedPatient : patient))
      );
      return updatedPatient;
    } catch (err) {
      setError(err.message || `An error occurred while updating patient ${id}.`);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Delete a patient: filters item away immediately from UI state tree
  const deletePatient = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      await patientService.delete(id);
      setPatients((prevPatients) => prevPatients.filter((patient) => patient.id !== id));
    } catch (err) {
      setError(err.message || `An error occurred while trying to delete patient ${id}.`);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    patients,
    loading,
    error,
    fetchPatients,
    getPatient,
    createPatient,
    updatePatient,
    deletePatient
  };
};

export default usePatients;

// CRUD for Patients

/*
 returns:
 const {
  patients,
  loading,
  error,
  fetchPatients,
  getPatient,
  createPatient,
  updatePatient,
  deletePatient
} = usePatients();

inside:
fetchPatients()  -> GET /patients
getPatient(id)   -> GET /patients/:id
createPatient()  -> POST /patients
updatePatient()  -> PUT /patients/:id
deletePatient()  -> DELETE /patients/:id
*/ 