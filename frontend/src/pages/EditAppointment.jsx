import React, { useState } from 'react';
import { MdEdit, MdArrowBack } from 'react-icons/md';
import AppointmentForm from '../components/AppointmentForm';

const EditAppointment = () => {
  // Preset model blueprint for presentation verification
  const [editAppointmentData, setEditAppointmentData] = useState({
    patientID: 'p123',
    patientName: 'John Doe',
    doctorId: 'd2',
    doctorName: 'Dr. Smith',
    appointmentDate: '2026-07-15',
    startTime: '11:00',
    endTime: '11:30',
    serviceType: 'Specialist Consultation',
    clinicAddress: 'Bulevardul Victoriei nr. 10, Sibiu',
  });

  const handleUpdateAppointmentPreview = () => {
    console.log('Updating local matrix with state parameters:', editAppointmentData);
    window.alert('UI Action Triggered: Appointment layout records updated.');
  };

  const handleDeleteAppointmentPreview = () => {
    if (window.confirm('Confirm Delete\nAre you sure you want to drop this appointment layout?')) {
      window.alert('UI Action Triggered: Data deletion execution pattern mocked.');
    }
  };

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      <div className="flex-1 px-4 pt-6 overflow-y-auto pb-24 max-w-2xl mx-auto w-full">
        
        {/* Navigation Deck Element */}
        <button
          type="button"
          onClick={() => window.alert('UI Action Triggered: Back trace link.')}
          className="flex items-center gap-2 text-blue-500 hover:text-blue-700 bg-transparent border-none cursor-pointer transition-colors mb-6"
        >
          <MdArrowBack size={24} />
          <span className="text-sm font-medium">Back</span>
        </button>

        {/* Framing Banner Area */}
        <div className="flex flex-col items-center mb-6">
          <MdEdit size={50} className="text-blue-500" />
          <h1 className="text-3xl font-bold mt-2 m-0 text-gray-800">Edit Appointment</h1>
          <p className="text-base mt-1 m-0 text-gray-500">Modify selected schedule fields</p>
        </div>

        {/* Input Scope Container */}
        <div className="rounded-lg shadow-sm p-6 bg-white border border-gray-200 mb-6">
          <AppointmentForm 
            formData={editAppointmentData} 
            setFormData={setEditAppointmentData} 
          />

          {/* Operations Footer Block */}
          <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-100">
            <button
              type="button"
              className="px-4 py-2 rounded-lg text-white border-none cursor-pointer transition-colors hover:bg-red-600 bg-red-500"
              onClick={handleDeleteAppointmentPreview}
            >
              Delete
            </button>

            <div className="flex gap-3">
              <button
                type="button"
                className="border px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors bg-gray-50 border-gray-200 text-gray-800"
                onClick={() => window.alert('UI Action Triggered: Dismiss edits state transformation.')}
              >
                Cancel
              </button>
              <button
                type="button"
                className="px-4 py-2 rounded-lg text-white cursor-pointer transition-colors border-none bg-blue-500 hover:bg-blue-600"
                onClick={handleUpdateAppointmentPreview}
              >
                Update
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default EditAppointment;