import React, { useState, useRef } from 'react';
import { 
  MdMedicalServices, MdPersonAdd, MdLogin 
} from 'react-icons/md';
import PatientForm from '../components/PatientForm';

// Import your new components
import SecurityCodeModal from '../components/SecurityCodeModal';

export default function Register() {
  // 1. Keep only the raw input states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // 2. Modal UI state
  const [modalVisible, setModalVisible] = useState(false);

  // 3. Profile Form Data State
  const [profileData, setProfileData] = useState({
    id: '',
    name: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    profileImage: null,
    location: '',
    cnp: ''
  });

  const imageInputRef = useRef(null);

  const handleFormChange = (field, value) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFormChange('profileImage', { uri: URL.createObjectURL(file), file });
    }
  };

  const handleRegisterPreview = () => {
    setModalVisible(true);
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

        {/* Reusable Profile Sub-Form Component */}
        <PatientForm 
          formData={profileData}
          onChange={handleFormChange}
          imageInputRef={imageInputRef}
          onImageUpload={handleImageUpload}
        />

        {/* Form Action Button */}
        <button
          onClick={handleRegisterPreview}
          className="w-full py-4 px-6 rounded-2xl bg-blue-600 hover:bg-blue-700 cursor-pointer shadow-sm flex justify-center items-center mb-6 transition-colors border-none"
        >
          <MdPersonAdd size={20} color="white" />
          <span className="text-white text-lg font-semibold ml-2">Create Account</span>
        </button>

        {/* Clean Sign In Redirect Visual */}
        <div className="flex flex-col items-center pb-8">
          <p className="text-gray-600 text-base mb-3 m-0">Already have an account?</p>
          <button 
            onClick={() => alert('Navigate to login view')}
            className="w-full bg-white py-3 px-6 rounded-xl shadow-sm border border-blue-200 flex items-center justify-center cursor-pointer hover:bg-blue-50 transition-colors"
          >
            <MdLogin size={18} color="#3B82F6" />
            <span className="text-blue-600 text-base font-semibold ml-2">Sign In</span>
          </button>
        </div>
      </div>

      {/* REPLACED: Security Code Verification Overlay Modal */}
      <SecurityCodeModal 
        isVisible={modalVisible}
        onClose={() => setModalVisible(false)}
        onVerify={(code) => {
          setModalVisible(false);
          alert(`Registration success flow complete! Code used: ${code}`);
        }}
        targetEmail={email}
      />
    </div>
  );
}