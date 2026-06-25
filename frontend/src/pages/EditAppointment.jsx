import React, { useState, useEffect } from 'react';
import { MdEdit, MdArrowBack } from 'react-icons/md';
import AppointmentForm from '../components/AppointmentForm';
import { useAppointments } from '../hooks/useAppointments';
import { useLocation, useNavigate } from 'react-router-dom';

// Import the hooks needed for the dropdowns
import { useDoctors } from '../hooks/useDoctors'; 
import { usePatients } from '../hooks/usePatients';

const EditAppointment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { updateAppointment, cancelAppointment } = useAppointments();
  
  // Track loading state for button disabling
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch doctors and patients for the dropdowns
  const { doctors, loading: doctorsLoading, error: doctorsError } = useDoctors();
  const { patients, loading: patientsLoading, error: patientsError, fetchPatients } = usePatients();

  // Grab the appointment data passed from the Modal
  const appointmentToEdit = location.state;

  const [editAppointmentData, setEditAppointmentData] = useState({
    id: '',
    doctorId: '',
    patientId: '',
    serviceId: '',
    appointmentDate: '',
    startTime: '',
    endTime: '',
    notes: '',
    status: '', 
  });

  // Fetch patients on mount
  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  // Pre-populate the form when the component mounts
  useEffect(() => {
    if (appointmentToEdit) {
      setEditAppointmentData({
        id: appointmentToEdit.id,
        doctorId: appointmentToEdit.doctorId,
        patientId: appointmentToEdit.patientId,
        serviceId: appointmentToEdit.serviceId,
        // Extract exact strings to avoid local timezone shifts changing the dates
        appointmentDate: appointmentToEdit.appointmentDate?.substring(0, 10) || '',
        startTime: appointmentToEdit.startTime?.substring(11, 16) || '',
        endTime: appointmentToEdit.endTime?.substring(11, 16) || '',
        notes: appointmentToEdit.notes || '',
        status: appointmentToEdit.status,
      });
    } else {
      // If a user navigates directly to /edit-appointment without selecting one, send them back
      window.alert('No appointment data found. Redirecting...');
      navigate(-1);
    }
  }, [appointmentToEdit, navigate]);

  const handleUpdateAppointment = async () => {
    setIsSubmitting(true);
    try {
      const putPayload = {
        doctorId: Number(editAppointmentData.doctorId),
        patientId: Number(editAppointmentData.patientId),
        serviceId: Number(editAppointmentData.serviceId),
        // Reconstruct proper UTC strings for the API
        appointmentDate: `${editAppointmentData.appointmentDate}T00:00:00.000Z`,
        startTime: `${editAppointmentData.appointmentDate}T${editAppointmentData.startTime}:00.000Z`,
        endTime: `${editAppointmentData.appointmentDate}T${editAppointmentData.endTime}:00.000Z`,
        notes: editAppointmentData.notes,
        status: 'RESCHEDULED' // Automatically update status on edit as requested
      };

      await updateAppointment(editAppointmentData.id, putPayload);
      window.alert(`Record #${editAppointmentData.id} updated successfully.`);
      navigate(-1); 
    } catch (error) {
      window.alert(error.message || 'Failed to update the appointment.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteAppointment = async () => {
    if (window.confirm(`Are you sure you want to cancel appointment record #${editAppointmentData.id}?`)) {
      setIsSubmitting(true);
      try {
        await cancelAppointment(editAppointmentData.id);
        window.alert('Appointment canceled successfully.');
        navigate(-1); 
      } catch (error) {
        window.alert(error.message || 'Failed to cancel the appointment.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  // Prevent rendering if the router state is empty
  if (!appointmentToEdit) return null;

  const isLoadingLists = doctorsLoading || patientsLoading;
  const listError = doctorsError || patientsError;

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      <div className="flex-1 px-4 pt-6 overflow-y-auto pb-24 max-w-2xl mx-auto w-full">
        
        {/* Navigation Deck Back Link */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-blue-500 hover:text-blue-700 bg-transparent border-none cursor-pointer transition-colors mb-6 focus:outline-none"
        >
          <MdArrowBack size={24} />
          <span className="text-sm font-medium">Back to appointments</span>
        </button>

        {/* Framing Banner Heading Context */}
        <div className="flex flex-col items-center mb-6">
          <MdEdit size={50} className="text-blue-500" />
          <h1 className="text-3xl font-bold mt-2 m-0 text-gray-800">Edit Appointment</h1>
          <p className="text-base mt-1 m-0 text-gray-500">
            Current status: <span className="text-blue-600 font-semibold text-xs bg-blue-50 px-2 py-0.5 rounded">{editAppointmentData.status}</span>
          </p>
        </div>

        {/* Input Scope Canvas Container */}
        <div className="rounded-lg shadow-sm p-6 bg-white border border-gray-200 mb-6">
          
          {isLoadingLists ? (
            <div className="text-center py-8 text-gray-500">Loading clinic data...</div>
          ) : listError ? (
            <div className="text-center py-8 text-red-500">
              Error loading data. Please try refreshing the page.
            </div>
          ) : (
            <>
              <AppointmentForm 
                formData={editAppointmentData} 
                setFormData={setEditAppointmentData} 
                doctors={doctors}
                patients={patients}
              />

              {/* Core Operations Deck Footer */}
              <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  disabled={isSubmitting}
                  className={`px-4 py-2 rounded-lg text-white font-medium border-none transition-colors ${isSubmitting ? 'bg-red-300 cursor-not-allowed' : 'bg-red-500 hover:bg-red-600 cursor-pointer'}`}
                  onClick={handleDeleteAppointment}
                >
                  Cancel Appointment
                </button>

                <div className="flex gap-3">
                  <button
                    type="button"
                    disabled={isSubmitting}
                    className={`border px-4 py-2 rounded-lg transition-colors font-medium ${isSubmitting ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-gray-50 border-gray-200 text-gray-800 hover:bg-gray-100 cursor-pointer'}`}
                    onClick={() => navigate(-1)}
                  >
                    Discard
                  </button>
                  <button
                    type="button"
                    disabled={isSubmitting}
                    className={`px-4 py-2 rounded-lg text-white font-medium transition-colors border-none ${isSubmitting ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600 cursor-pointer'}`}
                    onClick={handleUpdateAppointment}
                  >
                    {isSubmitting ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
};

export default EditAppointment;