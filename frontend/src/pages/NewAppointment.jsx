import React, { useState } from 'react';
import { MdAddBox } from 'react-icons/md';
import AppointmentForm from '../components/AppointmentForm';

const NewAppointment = () => {
  // Pure local configuration preview state
  const [newAppointment, setNewAppointment] = useState({
    patientID: 'p123',
    patientName: 'John Doe',
    doctorId: 'd1',
    doctorName: 'Dr. Jane Doe',
    appointmentDate: new Date().toISOString().split('T')[0], 
    startTime: '09:00',
    endTime: '09:30',
    serviceType: 'General Consultation',
    clinicAddress: 'Strada Medicală nr. 24, Sibiu',
  });

  const handleAddAppointmentPreview = () => {
    console.log('Static UI Snapshot Payload Created:', newAppointment);
    window.alert('UI Action Triggered: Routing event to payment module configuration layout.');
  };

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      <div className="flex-1 px-4 pt-6 overflow-y-auto pb-24 max-w-2xl mx-auto w-full">
        
        {/* Layout Head */}
        <div className="flex flex-col items-center mb-6">
          <MdAddBox size={50} className="text-blue-500" />
          <h1 className="text-3xl font-bold mt-2 m-0 text-gray-800">New Appointment</h1>
          <p className="text-base mt-1 m-0 text-gray-500">Create a new appointment profile</p>
        </div>

        {/* Structural Context Area */}
        <div className="rounded-lg shadow-sm p-6 bg-white border border-gray-200 mb-6">
          <AppointmentForm 
            formData={newAppointment} 
            setFormData={setNewAppointment} 
          />

          {/* Controller Interface Deck */}
          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              className="border px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors bg-gray-50 border-gray-200 text-gray-800"
              onClick={() => window.alert('UI Action Triggered: Back/Cancel event.')}
            >
              Cancel
            </button>
            <button
              type="button"
              className="px-4 py-2 rounded-lg text-white cursor-pointer transition-colors border-none bg-blue-500 hover:bg-blue-600"
              onClick={handleAddAppointmentPreview}
            >
              Select Payment Method
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default NewAppointment;