import React, { useState, useEffect } from 'react';
import { MdPerson } from 'react-icons/md';
import DoctorForm from '../components/DoctorForm';
import { useDoctors } from '../hooks/useDoctors';

const DoctorProfile = () => {
  const { getDoctor, updateDoctor, loading, error } = useDoctors();
  const [dbDoctorProfile, setDbDoctorProfile] = useState(null);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // 1. Get and parse the profile from localStorage
        const storedProfile = localStorage.getItem('userProfile');
        if (!storedProfile) {
          setAuthError("No user profile found. Please log in.");
          return;
        }

        const userProfile = JSON.parse(storedProfile);
        const doctorId = userProfile?.doctor?.id;

        if (!doctorId) {
          setAuthError("No associated doctor profile found for this account.");
          return;
        }

        // 2. Fetch the actual profile using the dynamic ID
        const data = await getDoctor(doctorId);
        setDbDoctorProfile(data);
      } catch (err) {
        console.error("Failed to load doctor profile:", err);
      }
    };
    
    fetchProfile();
  }, [getDoctor]);

  const handleUpdateProfileSubmit = async (updatedPayload) => {
    try {
      await updateDoctor(dbDoctorProfile.id, updatedPayload);
      window.alert('Profile successfully updated!');
    } catch (err) {
      console.error(err);
      window.alert('Failed to update profile. Please try again.');
    }
  };

  // Render local authentication errors (e.g., missing local storage data)
  if (authError) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <p className="text-red-500 font-medium">{authError}</p>
      </div>
    );
  }

  if (loading && !dbDoctorProfile) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <p className="text-gray-500">Loading profile data...</p>
      </div>
    );
  }

  if (error && !dbDoctorProfile) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <p className="text-red-500">Error: {error}</p>
      </div>
    );
  }

  if (!dbDoctorProfile) return null;

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      <div className="flex flex-col items-center mt-12 mb-4">
        <MdPerson size={50} className="text-blue-500" />
        <h1 className="text-3xl font-bold mt-2 m-0 text-gray-800">Doctor Profile</h1>
        <p className="text-base mt-1 m-0 text-gray-500">Modify existing practitioner options</p>
      </div>
      
      <DoctorForm 
        initialData={dbDoctorProfile} 
        onSubmit={handleUpdateProfileSubmit} 
        submitButtonText={loading ? "Updating..." : "Update Profile"}
      />
    </div>
  );
};

export default DoctorProfile;