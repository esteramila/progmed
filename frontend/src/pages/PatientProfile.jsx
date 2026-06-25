import React, { useState, useEffect, useRef } from 'react';
import { MdPerson, MdSave, MdLocalHospital } from 'react-icons/md';
import PatientForm from '../components/PatientForm';
import { SectionHeader } from '../components/ui/FormUI';

// Import the hook
import { usePatients } from '../hooks/usePatients';

const PatientProfile = () => {
  // TODO: Replace this hardcoded ID with the dynamic ID from your Auth context/state
  const PATIENT_ID = 2;

  const { getPatient, updatePatient, loading, error } = usePatients();
  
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

  // Fetch the patient profile on component mount
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await getPatient(PATIENT_ID);
        // Map the backend response into the local form state
        setProfileData((prev) => ({
          ...prev,
          ...data,
          // Extract just the date part for the input field if birthDate exists
          birthDate: data.birthDate ? data.birthDate.substring(0, 10) : '' 
        }));
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      }
    };

    loadProfile();
  }, [getPatient, PATIENT_ID]);

  const handleFormChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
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

    // Let's build a minimal payload matching your successful Postman test.
    // We will only send the basic contact/name details to bypass strict constraints.
    const updatePayload = {
      firstName: profileData.firstName,
      lastName: profileData.lastName,
      phoneNumber: formattedPhone,
    };

    // Only append these if your backend explicitly allows updating them
    if (profileData.gender) updatePayload.gender = profileData.gender;
    if (profileData.birthDate) {
      updatePayload.birthDate = new Date(profileData.birthDate).toISOString();
    }
    
    // OMITTING 'cnp' temporarily: if your backend checks if the CNP exists 
    // without ignoring the current user's ID, updating it will crash the DB.

    try {
      await updatePatient(profileData.id || PATIENT_ID, updatePayload);
      window.alert('Profile successfully updated!');
    } catch (err) {
      console.error("Failed to update profile:", err);
      window.alert('Failed to update profile. Check backend terminal for details.');
    }
  };

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      <div className="flex-1 px-6 py-8 overflow-y-auto pb-24 max-w-3xl mx-auto w-full">

        {/* Presentation Header */}
        <div className="flex flex-col items-center mb-8 mt-4">
          <MdPerson size={50} className="text-blue-500" />
          <h1 className="text-3xl font-bold mt-2 m-0 text-gray-800">Your Profile</h1>
          <p className="text-base mt-1 m-0 text-gray-500">Update your account information</p>
        </div>

        {/* Global Error Display */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm text-center">
            {error}
          </div>
        )}

        {/* Linked Dynamic Form Configuration */}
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

        {/* Medical History Section */}
        <div className="rounded-2xl p-6 mb-6 shadow-sm border bg-white border-gray-200 max-w-md mx-auto">
          <SectionHeader title="Medical History at ProgMed" icon={MdLocalHospital} />

          <div className="mb-4">
            <label className="block text-gray-700 mb-1 font-medium text-sm">Past Appointments</label>
            <div className="p-4 bg-gray-50 border border-dashed border-gray-300 rounded-xl">
              <p className="text-gray-500 text-sm m-0">
                Connected data arrays parsing your backend appointments will map cards inside this wrapper container.
              </p>
            </div>
          </div>
        </div>

        {/* Form Action Handler */}
        <div className="max-w-md mx-auto">
          <button
            type="button"
            onClick={handleSaveProfile}
            disabled={loading}
            className={`w-full rounded-2xl py-4 flex justify-center items-center mt-6 mb-12 shadow-sm border-none transition-colors ${
              loading 
                ? 'bg-blue-300 cursor-not-allowed' 
                : 'bg-blue-500 hover:bg-blue-600 cursor-pointer'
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