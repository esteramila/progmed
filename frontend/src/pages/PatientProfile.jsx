import React, { useState, useEffect, useRef } from 'react';
import { MdPerson, MdSave } from 'react-icons/md';
import PatientForm from '../components/PatientForm';
import { usePatients } from '../hooks/usePatients';

const PatientProfile = () => {
  const { getPatient, updatePatient, loading, error } = usePatients();
  const [authError, setAuthError] = useState(null);
  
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

  useEffect(() => {
    const loadProfile = async () => {
      try {
        // 1. Get and parse the profile from localStorage
        const storedProfile = localStorage.getItem('userProfile');
        if (!storedProfile) {
          setAuthError("No user profile found. Please log in.");
          return;
        }

        const userProfile = JSON.parse(storedProfile);
        const patientId = userProfile?.patient?.id;

        if (!patientId) {
          setAuthError("No associated patient profile found for this account.");
          return;
        }

        // 2. Fetch data using the dynamic ID
        const data = await getPatient(patientId);
        
        setProfileData((prev) => ({
          ...prev,
          ...data,
          birthDate: data.birthDate ? data.birthDate.substring(0, 10) : '' 
        }));
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      }
    };

    loadProfile();
  }, [getPatient]);

  const handleFormChange = (field, value) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFormChange('profileImage', { uri: URL.createObjectURL(file), file });
    }
  };

  const handleSaveProfile = async () => {
    let formattedPhone = profileData.phoneNumber;
    if (formattedPhone && !formattedPhone.startsWith('+40')) {
      formattedPhone = `+40${formattedPhone}`;
    }
  
    const updatePayload = {
      firstName: profileData.firstName,
      lastName: profileData.lastName,
      phoneNumber: formattedPhone,
    };

    if (profileData.gender) updatePayload.gender = profileData.gender;
    if (profileData.birthDate) {
      updatePayload.birthDate = new Date(profileData.birthDate).toISOString();
    }

    try {
      await updatePatient(profileData.id, updatePayload);
      window.alert('Profile successfully updated!');
    } catch (err) {
      console.error("Failed to update profile:", err);
      window.alert('Failed to update profile. Check backend terminal for details.');
    }
  };

  if (authError) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <p className="text-red-500 font-medium">{authError}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      <div className="flex-1 px-6 py-8 overflow-y-auto pb-24 max-w-3xl mx-auto w-full">

        <div className="flex flex-col items-center mb-8 mt-4">
          <MdPerson size={50} className="text-blue-500" />
          <h1 className="text-3xl font-bold mt-2 m-0 text-gray-800">Your Profile</h1>
          <p className="text-base mt-1 m-0 text-gray-500">Update your account information</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm text-center">
            {error}
          </div>
        )}

        {loading && !profileData.id ? (
          <div className="flex justify-center items-center py-10">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <PatientForm 
            formData={profileData}
            onChange={handleFormChange}
            imageInputRef={imageInputRef}
            onImageUpload={handleImageUpload}
            showAuthFields={false} 
          />
        )}

        <div className="max-w-md mx-auto">
          <button
            type="button"
            onClick={handleSaveProfile}
            disabled={loading}
            className={`w-full rounded-2xl py-4 flex justify-center items-center mt-6 mb-12 shadow-sm border-none transition-colors ${
              loading ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600 cursor-pointer'
            }`}
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <MdSave size={20} color="white" />
            )}
            <span className="text-white text-base font-semibold ml-2">
              {loading ? 'Saving...' : 'Save Profile'}
            </span>
          </button>
        </div>

      </div>
    </div>
  );
};

export default PatientProfile;