import React, { useState, useRef } from 'react';
import { MdPerson, MdSave, MdLocalHospital } from 'react-icons/md';
import PatientForm, { SectionHeader } from '../components/PatientForm';

const PatientProfile = () => {
  // Pure local presentation state
  const [profileData, setProfileData] = useState({
    id: 'patient-001',
    name: 'John Doe',
    phone: '721 000 000',
    email: 'john.doe@example.com',
    dateOfBirth: '1990-01-01',
    gender: 'male',
    profileImage: null,
    location: 'bucharest',
    cnp: '1900101123456'
  });

  const imageInputRef = useRef(null);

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

  const handleSavePreview = () => {
    console.log('Static UI Snapshot Payload:', profileData);
    window.alert('UI Action Triggered: Profile saved locally.');
  };

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      <div className="flex-1 px-6 py-8 overflow-y-auto pb-24 max-w-3xl mx-auto w-full">

        {/* Presentation Header */}
        <div className="flex flex-col items-center mb-8 mt-4">
          <MdPerson size={50} className="text-blue-500" />
          <h1 className="text-3xl font-bold mt-2 m-0 text-gray-800">Your Profile</h1>
          <p className="text-base mt-1 m-0 text-gray-500">Update your information</p>
        </div>

        {/* Reusable Core Presentation Component */}
        <PatientForm 
          formData={profileData}
          onChange={handleFormChange}
          imageInputRef={imageInputRef}
          onImageUpload={handleImageUpload}
          isSaving={false}
        />

        {/* Medical History Blueprint Box */}
        <div className="rounded-2xl p-6 mb-6 shadow-sm border bg-white border-gray-200">
          <SectionHeader title="Medical History at ProgMed" icon={MdLocalHospital} />

          <div className="mb-4">
            <label className="block text-gray-700 mb-1 font-medium">Past Appointments</label>
            <div className="p-4 bg-gray-50 border border-dashed border-gray-300 rounded-xl">
              <p className="text-gray-500 text-sm m-0">
                [UI Mock] Completed database appointment cards will display inside this grid wrapper.
              </p>
            </div>
          </div>
        </div>

        {/* Structural Form Actions */}
        <button
          type="button"
          onClick={handleSavePreview}
          className="w-full rounded-2xl py-4 flex justify-center items-center mt-6 mb-12 shadow-sm border-none cursor-pointer hover:bg-blue-600 transition-colors bg-blue-500"
        >
          <div className="flex items-center">
            <MdSave size={20} color="white" />
            <span className="text-white text-base font-semibold ml-2">Save Profile</span>
          </div>
        </button>

      </div>
    </div>
  );
};

export default PatientProfile;