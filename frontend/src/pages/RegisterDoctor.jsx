import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdAdd } from 'react-icons/md';

import DoctorForm from '../components/DoctorForm';

// Hooks
import { useAuth } from '../hooks/useAuth';
import { useDoctors } from '../hooks/useDoctors';

const RegisterDoctor = () => {
  const navigate = useNavigate();
  
  // 1. Initialize useAuth and destructure the missing items
  const { register, login, loading: authLoading, error: authError } = useAuth();
  
  // Hook Data for Doctors
  const { createDoctor, loading: doctorLoading, error: doctorError } = useDoctors();

  const [modalVisible, setModalVisible] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState('');

  // Now authLoading is defined and this line will work perfectly!
  const isProcessing = authLoading || doctorLoading;

  const handleRegisterSubmit = async (compiledPayload) => {
    if (isProcessing) return;

    try {
      // Extract auth data from the payload 
      const { email, password, ...doctorProfileData } = compiledPayload;

      if (!email || !password) {
        throw new Error("Email and password are required to register an account.");
      }

      // Create User Auth Account
      const userPayload = { email, password, role: 'DOCTOR' };
      const authResponse = await register(userPayload);
      
      // LOG IN IMMEDIATELY to retrieve and store the Bearer token
      const loginResponse = await login(email, password);
      
      // Extract userId from the login or auth response
      const newUserId = loginResponse?.user?.id || authResponse?.user?.id || authResponse?.id;

      if (!newUserId) {
        throw new Error("User creation succeeded, but no User ID was returned.");
      }

      // Create the Doctor Profile
      const finalDoctorPayload = {
        ...doctorProfileData,
        userId: newUserId,
      };

      await createDoctor(finalDoctorPayload);
      
      // Optional: Redirect the user somewhere successful after registration
      // navigate('/dashboard');

    } catch (err) {
      console.error("Doctor registration flow failed:", err);
    }
  };

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      
      {/* Header Layout */}
      <div className="flex flex-col items-center mt-12 mb-4">
        <MdAdd size={50} className="text-blue-500" />
        <h1 className="text-3xl font-bold mt-2 m-0 text-gray-800">Register a Doctor</h1>
        <p className="text-base mt-1 m-0 text-gray-500">Set up a new database medical profile</p>
      </div>

      {/* Global Error Display */}
      {(authError || doctorError) && (
        <div className="max-w-2xl mx-auto w-full px-4 mb-4">
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm text-center">
            {authError || doctorError}
          </div>
        </div>
      )}

      {/* Main Form Assembly */}
      <div className="flex-1 px-4 max-w-2xl mx-auto w-full pb-24">
        <DoctorForm 
          onSubmit={handleRegisterSubmit} 
          submitButtonText={isProcessing ? "Creating Account..." : "Create Account"}
          disabled={isProcessing} 
        />
      </div>
    </div>
  );
};

export default RegisterDoctor;