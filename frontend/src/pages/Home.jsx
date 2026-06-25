import React, { useState, useEffect } from 'react';
import { MdMedicalServices } from 'react-icons/md';
import AppointmentDetailsModal from '../components/AppointmentDetailsModal';
import List from '../components/List';
import DoctorDetailsModal from '../components/DoctorDetailsModal';
import { useAppointments } from '../hooks/useAppointments'; 

const Home = () => {
  const { appointments, loading, error } = useAppointments();

  const [showAppointmentModal, setShowAppointmentModal] = useState(false);
  const [showDoctorModal, setShowDoctorModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [selectedDoctorId, setSelectedDoctorId] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  // Load the current logged-in user's profile info
  useEffect(() => {
    const storedData = localStorage.getItem('userToken');
    if (storedData) {
      try {
        const parsed = JSON.parse(storedData);
        setCurrentUser(parsed.user); 
      } catch (e) {
        console.error("Failed to parse user session info", e);
      }
    }
  }, []);

  // Determine if the active user is a doctor
  const isDoctorView = currentUser?.role?.toUpperCase() === 'DOCTOR';

  const getCurrentDate = () => {
    return new Date().toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  // Multi-layered filtering 
  const userAppointments = appointments.filter((apt) => {
    if (!currentUser) return true; 

    const matchesPatientUser = apt.patient?.userId === currentUser.id;
    const matchesDoctorUser = apt.doctor?.userId === currentUser.id;

    const matchesPatientId = currentUser.patient?.id ? apt.patientId === currentUser.patient.id : false;
    const matchesDoctorId = currentUser.doctor?.id ? apt.doctorId === currentUser.doctor.id : false;

    const matchesPatientEmail = apt.patient?.user?.email === currentUser.email;
    const matchesDoctorEmail = apt.doctor?.user?.email === currentUser.email;

    return (
      matchesPatientUser || 
      matchesDoctorUser || 
      matchesPatientId || 
      matchesDoctorId || 
      matchesPatientEmail || 
      matchesDoctorEmail
    );
  });

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      <div className="flex-1 px-4 pt-6 overflow-y-auto pb-24 max-w-2xl mx-auto w-full">

        <div className="flex flex-col items-center mb-6 mt-4">
          <MdMedicalServices size={50} className="text-blue-500" />
          <h1 className="text-3xl font-bold mt-2 m-0 text-gray-800">
            My Appointments
          </h1>
          <p className="text-base mt-1 m-0 text-gray-500">
            {getCurrentDate()}
          </p>
        </div>

        <div className="mb-16">
          <h2 className="text-xl font-semibold mb-4 m-0 text-gray-800">
            Schedule Overview
          </h2>
          
          {loading ? (
            <div className="flex justify-center items-center py-10 text-gray-500">
              <p>Loading your schedule...</p>
            </div>
          ) : error ? (
            <div className="bg-red-50 p-4 rounded-md text-red-600 text-center mb-4">
              <p>{error}</p>
            </div>
          ) : (
            <List 
              items={userAppointments} 
              isDoctor={isDoctorView} // Dynamically passed
              onAppointmentSelect={(item) => { 
                setSelectedAppointment(item);
                setShowAppointmentModal(true);
              }}
              emptyIconSize={64}
              emptyTitle="No appointments found"
              emptySubtitle="You don't have any medical appointments scheduled right now."
            />
          )}
        </div>
      </div>

      <AppointmentDetailsModal
        isOpen={showAppointmentModal}
        onClose={() => setShowAppointmentModal(false)}
        appointmentData={selectedAppointment}
        isDoctor={isDoctorView} // Dynamically passed
        onEdit={(data) => alert(`Edit requested for appointment ID: ${data.id}`)}
        onDoctorClick={(doctorId) => {
          setSelectedDoctorId(doctorId);
          setShowDoctorModal(true);
        }}
      />

      <DoctorDetailsModal 
        isOpen={showDoctorModal}
        onClose={() => setShowDoctorModal(false)}
        doctorId={selectedDoctorId}
      />
    </div>
  );
};

export default Home;