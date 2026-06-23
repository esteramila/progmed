import React, { useState } from 'react';
import { MdPerson } from 'react-icons/md';
import DoctorForm from '../components/DoctorForm';

const DoctorProfile = () => {
  // Instantly rendered static mockup mockData template
  const [initialData] = useState({
    name: "Dr. Jane Doe",
    phone: "721000000",
    location: "bucharest",
    specialty: "Cardiology",
    subspecialties: "Interventional Cardiology",
    clinicAddress: "Strada Exemplu nr. 10",
    yearsPractice: "12",
    bio: "Passionate about cardiac health and patient care management structures."
  });

  const handleSaveProfilePreview = (formData) => {
    console.log('Triggered update existing profile with payload data:', formData);
    window.alert('UI Action Triggered: Profile information save event.');
  };

  const handleSaveAvailabilityPreview = (availabilityData) => {
    console.log('Triggered save standalone availability layout parameters:', availabilityData);
    window.alert('UI Action Triggered: Working schedule save event.');
  };

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      {/* Visual Identity Title Deck */}
      <div className="flex flex-col items-center mt-12 mb-4">
        <MdPerson size={50} className="text-blue-500" />
        <h1 className="text-3xl font-bold mt-2 m-0 text-gray-800">Doctor Profile</h1>
        <p className="text-base mt-1 m-0 text-gray-500">Update the information</p>
      </div>
      
      {/* Configuration Controller Component */}
      <DoctorForm 
        initialData={initialData} 
        onSubmit={handleSaveProfilePreview} 
        onSaveAvailability={handleSaveAvailabilityPreview}
        isSaving={false}
        isSavingAvailability={false}
        submitButtonText="Update Profile"
      />
    </div>
  );
};

export default DoctorProfile;