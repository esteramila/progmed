import React, { useState } from 'react';
import { MdPerson } from 'react-icons/md';
import DoctorForm from '../components/DoctorForm';

const DoctorProfile = () => {
  const [dbDoctorProfile] = useState({
    id: 1,
    lastName: "Smith",
    firstName: "Alex",
    phoneNumber: "+40733333333",
    bio: "Specialist in General Cardiology with over 10 years of experience.",
    practiceYears: 10,
    userId: 4,
    locationId: 1,
    location: {
      id: 1,
      city: "Bucharest",
      street: "Victoriei Avenue",
      buildingNumber: "10A",
      floor: "2",
      roomNumber: "201"
    },
    services: [
      {
        id: 1,
        name: "General Consultation",
        duration: 30,
        price: "150"
      }
    ],
    user: {
      id: 4,
      email: "doctor.smith@example.com",
      role: "DOCTOR",
      status: "ACTIVE"
    }
  });

  const handleUpdateProfileSubmit = (updatedPayload) => {
    console.log(`Sending update request package to PUT /api/doctors/${dbDoctorProfile.id}:`, updatedPayload);
    window.alert('Profile changes assembled and ready for API transfer.');
  };

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      {/* Title Layout */}
      <div className="flex flex-col items-center mt-12 mb-4">
        <MdPerson size={50} className="text-blue-500" />
        <h1 className="text-3xl font-bold mt-2 m-0 text-gray-800">Doctor Profile</h1>
        <p className="text-base mt-1 m-0 text-gray-500">Modify existing practitioner options</p>
      </div>
      
      {/* Form Interface Frame */}
      <DoctorForm 
        initialData={dbDoctorProfile} 
        onSubmit={handleUpdateProfileSubmit} 
        submitButtonText="Update Profile"
      />
    </div>
  );
};

export default DoctorProfile;