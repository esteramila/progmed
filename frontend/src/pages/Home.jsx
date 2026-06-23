import React, { useState } from 'react';
import { MdMedicalServices } from 'react-icons/md';
import AppointmentDetailsModal from '../components/AppointmentDetailsModal';
import AppointmentList from '../components/AppointmentList';

// Static mock data to populate the UI preview
const MOCK_APPOINTMENTS = [
  {
    id: '1',
    patient_id: 'p1',
    patient_name: 'John Doe',
    doctor_name: 'Dr. Smith',
    start_time: '09:00',
    end_time: '10:00',
    appointment_date: new Date().toISOString().split('T')[0],
    service_type: 'General Checkup',
    appointment_state: 'scheduled',
    observations: 'Patient reports mild tension headaches over the past week.',
    location: 'Central Medical Plaza',
    room: 'Room 302',
    price: '$120'
  },
  {
    id: '2',
    patient_id: 'p2',
    patient_name: 'Sarah Jenkins',
    doctor_name: 'Dr. Smith',
    start_time: '14:30',
    end_time: '15:15',
    appointment_date: new Date().toISOString().split('T')[0],
    service_type: 'Cardiology Follow-up',
    appointment_state: 'rescheduled',
    observations: 'Routine check post-medication adjustment.',
    location: 'West Wing Clinic',
    room: 'Heart Lab B',
    price: '$200'
  }
];

const Home = () => {
  const [showAppointmentModal, setShowAppointmentModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const getCurrentDate = () => {
    return new Date().toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      <div className="flex-1 px-4 pt-6 overflow-y-auto pb-24 max-w-2xl mx-auto w-full">

        {/* Header */}
        <div className="flex flex-col items-center mb-6 mt-4">
          <MdMedicalServices size={50} className="text-blue-500" />
          <h1 className="text-3xl font-bold mt-2 m-0 text-gray-800">
            Today's Appointments
          </h1>
          <p className="text-base mt-1 m-0 text-gray-500">
            {getCurrentDate()}
          </p>
        </div>

        {/* Today's Appointments Section */}
        <div className="mb-16">
          <h2 className="text-xl font-semibold mb-4 m-0 text-gray-800">
            Today's Schedule
          </h2>
          
          <AppointmentList 
            appointments={MOCK_APPOINTMENTS}
            onAppointmentSelect={(item) => {
              setSelectedAppointment(item);
              setShowAppointmentModal(true);
            }}
            emptyIconSize={64}
            emptyTitle="No appointments today"
            emptySubtitle="Enjoy your free time or check the calendar for upcoming appointments."
          />
        </div>
      </div>

      {/* Appointment Details Modal */}
      <AppointmentDetailsModal
        isOpen={showAppointmentModal}
        onClose={() => setShowAppointmentModal(false)}
        appointmentData={selectedAppointment}
        onEdit={(data) => alert(`Edit requested for appointment ID: ${data.id}`)}
        onDelete={(data) => alert(`Cancel requested for appointment ID: ${data.id}`)}
      />
    </div>
  );
};

export default Home;