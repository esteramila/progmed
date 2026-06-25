import React, { useState, useEffect } from 'react';
import { 
  MdPersonOutline, MdPerson,
  MdEmail, MdPhone, MdLocationOn, MdHome, MdWork,
  MdEventAvailable 
} from 'react-icons/md';
import BaseModal from './ui/BaseModal'; 
import { doctorService } from '../services/doctorService'; // Ensure this path matches your project structure

import { useNavigate } from 'react-router-dom';

const DoctorDetailsModal = ({ isOpen, onClose, doctorId }) => {
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null); // Added error state

  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen && doctorId) {
      const fetchDoctorDetails = async () => {
        setLoading(true);
        setError(null); // Clear any previous errors
        
        try {
          // Fetch real data using the service we updated earlier
          const data = await doctorService.getDoctor(doctorId);
          setDoctor(data);
        } catch (err) {
          console.error("Failed to fetch doctor details:", err);
          setError(err.message);
        } finally {
          setLoading(false);
        }
      };

      fetchDoctorDetails();
    } else if (!isOpen) {
      // Clean up state when the modal closes so it's fresh for the next click
      setDoctor(null);
      setError(null);
    }
  }, [isOpen, doctorId]);

  const handleBookAppointment = () => {
    onClose();

    navigate("/progmed/new-appointment");
  };

  // Conditioned footer actions rendering (disabled if loading or if there's an error)
  const modalFooter = doctor && !loading && !error ? (
    <button
      onClick={handleBookAppointment}
      className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-6 rounded-xl shadow-sm transition-colors border-none cursor-pointer w-full justify-center sm:w-auto text-base"
    >
      <MdEventAvailable size={22} />
      New Appointment
    </button>
  ) : null;

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Doctor Details"
      footer={modalFooter}
    >
      {loading ? (
        <div className="text-center py-8 text-gray-500">Loading profile data...</div>
      ) : error ? (
        <div className="flex flex-col justify-center items-center py-8 text-red-500">
          <p className="text-lg m-0 font-semibold">Failed to load details</p>
          <p className="text-sm mt-2">{error}</p>
        </div>
      ) : !doctor ? (
        <div className="flex flex-col justify-center items-center py-8">
          <MdPersonOutline size={48} className="text-gray-400" />
          <p className="text-lg mt-4 m-0 text-gray-500">Doctor not found</p>
        </div>
      ) : (
        <>
          {/* Doctor Info */}
          <div className="flex flex-col items-center mb-6">
            <div className="rounded-full p-4 mb-3 flex justify-center items-center bg-blue-500/20">
              <MdPerson size={40} className="text-blue-500" />
            </div>
            <h3 className="text-2xl font-bold m-0 text-center text-gray-800">
              Dr. {doctor.firstName} {doctor.lastName}
            </h3>
            {doctor.bio && (
              <p className="text-sm px-4 text-center mt-2 text-gray-500 max-w-md italic">
                "{doctor.bio}"
              </p>
            )}
          </div>

          {/* Basic Contact Information */}
          <div className="mb-6">
            <h4 className="text-lg font-semibold m-0 text-gray-800 mb-3">Contact Information</h4>
            
            <div className="flex flex-col gap-3">
              <div className="flex items-center">
                <MdEmail size={20} className="shrink-0 text-gray-500" />
                <span className="text-sm ml-3 flex-1 break-all text-gray-600">
                  {doctor.user?.email || 'N/A'}
                </span>
              </div>
              
              <div className="flex items-center">
                <MdPhone size={20} className="shrink-0 text-gray-500" />
                <span className="text-sm ml-3 flex-1 text-gray-600">{doctor.phoneNumber}</span>
              </div>
              
              <div className="flex items-center">
                <MdLocationOn size={20} className="shrink-0 text-gray-500" />
                <span className="text-sm ml-3 flex-1 text-gray-600">
                  {doctor.location?.city || 'N/A'}
                </span>
              </div>
              
              <div className="flex items-center">
                <MdHome size={20} className="shrink-0 text-gray-500" />
                <span className="text-sm ml-3 flex-1 text-gray-600">
                  {doctor.location ? `Str. ${doctor.location.street} Nr. ${doctor.location.buildingNumber}` : 'N/A'}
                </span>
              </div>
            </div>
          </div>

          {/* Professional Experience */}
          <div className="mb-2">
            <h4 className="text-lg font-semibold m-0 text-gray-800 mb-3">Professional Experience</h4>
            <div className="mb-3">
              <div className="flex items-center mb-1">
                <MdWork size={20} className="text-gray-500" />
                <span className="text-sm font-medium ml-3 text-gray-800">Practice Length</span>
              </div>
              <p className="text-sm ml-8 m-0 text-gray-600">{doctor.practiceYears} Years Active</p>
            </div>
          </div>
        </>
      )}
    </BaseModal>
  );
};

export default DoctorDetailsModal;