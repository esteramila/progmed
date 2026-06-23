import React from 'react';
import { MdAdd } from 'react-icons/md';
import DoctorForm from '../components/DoctorForm';

const RegisterDoctor = () => {
  const handleRegisterPreview = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    window.alert('UI Action Triggered: Submit data payload.');
  };

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      {/* Header Layout */}
      <div className="flex flex-col items-center mt-12 mb-4">
        <MdAdd size={50} className="text-blue-500" />
        <h1 className="text-3xl font-bold mt-2 m-0 text-gray-800">Register a Doctor</h1>
        <p className="text-base mt-1 m-0 text-gray-500">Set up the medical profile</p>
      </div>

      {/* Main Form Assembly */}
      <DoctorForm 
        onSubmit={handleRegisterPreview} 
        submitButtonText="Create Account"
      />
    </div>
  );
};

export default RegisterDoctor;