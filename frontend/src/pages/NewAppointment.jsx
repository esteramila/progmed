import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdAddBox } from 'react-icons/md';
import AppointmentForm from '../components/AppointmentForm';

// Import your new hooks (adjust paths as necessary)
import { useDoctors } from '../hooks/useDoctors'; 
import { usePatients } from '../hooks/usePatients';

const NewAppointment = () => {
  const navigate = useNavigate();
  
  // 1. Form state (Holds the user's selections)
  const [newAppointment, setNewAppointment] = useState({
    doctorId: '',
    patientId: '',
    serviceId: '',
    appointmentDate: new Date().toISOString().split('T')[0], 
    startTime: '',
    endTime: '',
    notes: 'Initial consultation registration.',
    status: 'SCHEDULED'
  });

  // 2. Consume the custom hooks
  // Note: useDoctors auto-fetches on mount, so we just destructure what we need.
  const { doctors, loading: doctorsLoading, error: doctorsError } = useDoctors();
  
  // Note: usePatients requires a manual trigger, so we extract fetchPatients as well.
  const { patients, loading: patientsLoading, error: patientsError, fetchPatients } = usePatients();

  // 3. Fetch patients on mount
  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  // Combine loading and error states for the UI
  const isLoading = doctorsLoading || patientsLoading;
  const hasError = doctorsError || patientsError;

  const handleNext = () => {
    const apiPayload = {
      doctorId: Number(newAppointment.doctorId),
      patientId: Number(newAppointment.patientId),
      serviceId: Number(newAppointment.serviceId),
      appointmentDate: `${newAppointment.appointmentDate}T00:00:00.000Z`,
      startTime: `${newAppointment.appointmentDate}T${newAppointment.startTime}:00.000Z`,
      endTime: `${newAppointment.appointmentDate}T${newAppointment.endTime}:00.000Z`,
      notes: newAppointment.notes,
      status: newAppointment.status
    };

    navigate('/progmed/payment', { state: { apiPayload } });
  };

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      <div className="flex-1 px-4 pt-6 overflow-y-auto pb-24 max-w-2xl mx-auto w-full">
        
        <div className="flex flex-col items-center mb-6">
          <MdAddBox size={50} className="text-blue-500" />
          <h1 className="text-3xl font-bold mt-2 m-0 text-gray-800">New Appointment</h1>
          <p className="text-base mt-1 m-0 text-gray-500">Create a new appointment profile</p>
        </div>

        <div className="rounded-lg shadow-sm p-6 bg-white border border-gray-200 mb-6">
          
          {isLoading ? (
            <div className="text-center py-8 text-gray-500">Loading clinic data...</div>
          ) : hasError ? (
            <div className="text-center py-8 text-red-500">
              Error loading data. Please try refreshing the page.
            </div>
          ) : (
            <>
              {/* Pass the form state AND the fetched lists as separate props */}
              <AppointmentForm 
                formData={newAppointment} 
                setFormData={setNewAppointment} 
                doctors={doctors}
                patients={patients}
              />

              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  className="border px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors bg-gray-50 border-gray-200 text-gray-800 font-medium"
                  onClick={() => navigate(-1)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={!newAppointment.doctorId || !newAppointment.patientId || !newAppointment.serviceId || !newAppointment.startTime}
                  className="px-4 py-2 rounded-lg text-white font-medium transition-colors border-none bg-blue-500 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={handleNext}
                >
                  Next
                </button>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
};

export default NewAppointment;