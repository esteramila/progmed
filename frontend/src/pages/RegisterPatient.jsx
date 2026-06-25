import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdMedicalServices, MdPersonAdd, MdLogin } from 'react-icons/md';

import PatientForm from '../components/PatientForm';
import SecurityCodeModal from '../components/SecurityCodeModal';
import { checkCnpValidity } from '../components/ValidCnpChecklist';

// Hooks
import { useAuth } from '../hooks/useAuth';
import { usePatients } from '../hooks/usePatients';

export default function Register() {
  const navigate = useNavigate();
  
  // Hook Data
  const { register, login, verifyEmail, loading: authLoading, error: authError } = useAuth();
  const { createPatient, loading: patientLoading, error: patientError } = usePatients();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  // Structural Alignment with Database Field Properties
  const [profileData, setProfileData] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    birthDate: '',
    gender: '',
    cnp: '',
    city: '',
    profileImage: null
  });

  const imageInputRef = useRef(null);

  // Run dynamic verification checks across inputs
  const cnpStatus = checkCnpValidity(profileData.cnp);
  const isPasswordValid = password.length >= 8 && /[A-Z]/.test(password) && /\d/.test(password);
  const passwordsMatch = password === confirmPassword && confirmPassword.length > 0;
  const isEmailValid = email.includes('@') && email.includes('.');
  
  // High-level form compliance flag
  const isFormValid = 
    isEmailValid && 
    isPasswordValid && 
    passwordsMatch && 
    cnpStatus.isValid && 
    profileData.firstName && 
    profileData.lastName && 
    profileData.phoneNumber;

  const isProcessing = authLoading || patientLoading;

  const handleFormChange = (field, value) => {
    // Only allow typing digits for the CNP property input row
    if (field === 'cnp') {
      const numeralsOnly = value.replace(/\D/g, '');
      setProfileData(prev => ({ ...prev, [field]: numeralsOnly }));
      return;
    }
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFormChange('profileImage', { uri: URL.createObjectURL(file), file });
    }
  };

  const handleRegisterSubmit = async () => {
    if (!isFormValid || isProcessing) return;

    try {
      // 1. Create the User Auth Account
      const userPayload = { email, password, role: 'PATIENT' };
      const authResponse = await register(userPayload);
      
      // 2. LOG IN IMMEDIATELY to retrieve and store the Bearer token!
      const loginResponse = await login(email, password);
      
      // Extract userId from the login response (or auth response)
      const newUserId = loginResponse?.user?.id || authResponse?.user?.id || authResponse?.id;

      if (!newUserId) {
        throw new Error("User creation succeeded, but no User ID was returned.");
      }

      // 3. Create the Patient Profile (Now authorized with the token)
      const patientPayload = {
        lastName: profileData.lastName,
        firstName: profileData.firstName,
        phoneNumber: profileData.phoneNumber.startsWith('+40') ? profileData.phoneNumber : `+40${profileData.phoneNumber}`,
        birthDate: profileData.birthDate ? new Date(profileData.birthDate).toISOString() : null,
        gender: profileData.gender,
        cnp: profileData.cnp,
        userId: newUserId,
        locationId: 4 
      };

      await createPatient(patientPayload);

      // 4. Trigger Email Verification Step
      setModalVisible(true);

    } catch (err) {
      console.error("Registration flow failed:", err);
    }
  };

  const handleVerifyCode = async (code) => {
    try {
      await verifyEmail(code);
      setModalVisible(false);
      navigate('/login'); 
    } catch (err) {
      console.error("Verification failed", err);
      // Optional: Add a local state to show an error inside the modal
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 relative">
      <div className="flex-1 px-6 py-8 overflow-y-auto pb-24 max-w-md mx-auto w-full">
        
        {/* Header */}
        <div className="flex flex-col items-center mb-8 mt-8">
          <MdMedicalServices size={50} color="#3B82F6" />
          <h1 className="text-3xl font-bold text-gray-800 mt-2 m-0">ProgMed</h1>
          <p className="text-base text-gray-600 mt-1 m-0">Create Your Account</p>
        </div>

        {/* Global Error Display */}
        {(authError || patientError) && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm text-center">
            {authError || patientError}
          </div>
        )}

        {/* Bound Input Form Component */}
        <PatientForm 
          formData={profileData}
          onChange={handleFormChange}
          imageInputRef={imageInputRef}
          onImageUpload={handleImageUpload}
          email={email}
          onEmailChange={setEmail}
          password={password}
          onPasswordChange={setPassword}
          confirmPassword={confirmPassword}
          onConfirmPasswordChange={setConfirmPassword}
          showAuthFields={true}
        />

        {/* Action Button */}
        <button
          type="button"
          onClick={handleRegisterSubmit}
          disabled={!isFormValid || isProcessing}
          className={`w-full py-4 px-6 rounded-2xl shadow-sm flex justify-center items-center mb-6 transition-colors border-none ${
            isFormValid && !isProcessing
              ? 'bg-blue-600 hover:bg-blue-700 cursor-pointer' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {isProcessing ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <MdPersonAdd size={20} color={isFormValid ? "white" : "#9CA3AF"} />
          )}
          <span className={`text-lg font-semibold ml-2 ${isFormValid && !isProcessing ? 'text-white' : 'text-gray-500'}`}>
            {isProcessing ? 'Creating Account...' : 'Create Account'}
          </span>
        </button>

        {/* Navigation Visual */}
        <div className="flex flex-col items-center pb-8">
          <p className="text-gray-600 text-base mb-3 m-0">Already have an account?</p>
          <button 
            type="button"
            onClick={() => navigate('/login')}
            className="w-full bg-white py-3 px-6 rounded-xl shadow-sm border border-blue-200 flex items-center justify-center cursor-pointer hover:bg-blue-50 transition-colors"
          >
            <MdLogin size={18} color="#3B82F6" />
            <span className="text-blue-600 text-base font-semibold ml-2">Sign In</span>
          </button>
        </div>
      </div>

      <SecurityCodeModal 
        isVisible={modalVisible}
        onClose={() => setModalVisible(false)}
        onVerify={handleVerifyCode}
        targetEmail={email}
        loading={authLoading}
      />
    </div>
  );
}