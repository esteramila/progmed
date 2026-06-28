import React, { useState, useEffect } from 'react';
import { 
  MdPerson, 
  MdPhone, 
  MdHistory, 
  MdCheckCircle,
  MdCalendarToday, 
  MdPersonOutline,
  MdErrorOutline
} from 'react-icons/md';
import BaseModal from './ui/BaseModal'; 
import usePatients from '../hooks/usePatients';

const PatientDetailsModal = ({ isOpen, onClose, patientId }) => {
  const [patient, setPatient] = useState(null);
  const { getPatient, loading, error } = usePatients();

  // Fetch patient data when the modal opens and a patientId is provided
  useEffect(() => {
    let isMounted = true;

    const fetchPatientData = async () => {
      if (isOpen && patientId) {
        try {
          const data = await getPatient(patientId);
          if (isMounted) {
            setPatient(data);
          }
        } catch (err) {
          console.error("Failed to fetch patient details:", err);
        }
      } else if (!isOpen) {
        // Clear previous patient data when the modal closes
        if (isMounted) {
          setPatient(null);
        }
      }
    };

    fetchPatientData();

    // Cleanup function to prevent setting state on an unmounted component
    return () => {
      isMounted = false;
    };
  }, [isOpen, patientId, getPatient]);

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const modalFooter = (
    <button 
      onClick={onClose} 
      className="px-6 py-2.5 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors font-semibold border-none cursor-pointer"
    >
      Close Profile
    </button>
  );

  // Determine what content to show based on loading/error/data states
  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex flex-col justify-center items-center py-12 space-y-4">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-500 font-medium">Loading patient details...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex flex-col justify-center items-center py-12">
          <MdErrorOutline size={48} className="text-red-400" />
          <p className="text-lg mt-4 m-0 text-red-500 font-medium">{error}</p>
        </div>
      );
    }

    if (!patient) {
      return (
        <div className="flex flex-col justify-center items-center py-12">
          <MdPersonOutline size={48} className="text-gray-400" />
          <p className="text-lg mt-4 m-0 text-gray-500">Patient not found</p>
        </div>
      );
    }

    return (
      <>
        <div className="flex flex-col items-center mb-8">
          <div className="rounded-full p-4 mb-3 flex justify-center items-center bg-blue-500/10 border border-blue-100">
            <MdPerson size={48} className="text-blue-500" />
          </div>
          <h3 className="text-2xl font-bold m-0 text-center text-gray-800">
            {patient.firstName} {patient.lastName}
          </h3>
        </div>

        <div className="mb-8 p-5 rounded-xl bg-gray-50 border border-gray-100">
          <h4 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-4 m-0">Contact Details</h4>
          
          <div className="flex flex-col gap-4">
            <div className="flex items-center">
              <div className="bg-white p-2 rounded shadow-sm shrink-0">
                <MdPhone size={18} className="text-gray-500" />
              </div>
              <span className="text-base font-medium ml-3 flex-1 text-gray-700">{patient.phoneNumber || 'N/A'}</span>
            </div>
          </div>
        </div>
      </>
    );
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Patient Details"
      footer={modalFooter}
    >
      {renderContent()}
    </BaseModal>
  );
};

export default PatientDetailsModal;