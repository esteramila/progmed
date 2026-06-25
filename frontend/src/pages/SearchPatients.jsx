import React, { useState, useEffect } from 'react';
import { 
  MdPeople, 
  MdSearch
} from 'react-icons/md';
import PatientDetailsModal from '../components/PatientDetailsModal';
import List from '../components/List';

// Import the custom hook
import { usePatients } from '../hooks/usePatients';

const SearchPatients = () => {
  // Consume hook for fetching data
  const { patients, loading, error, fetchPatients } = usePatients();

  // State for UI interactions
  const [showPatientModal, setShowPatientModal] = useState(false);
  const [selectedPatientId, setSelectedPatientId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch all patients on component mount
  useEffect(() => {
    fetchPatients().catch(err => {
      console.error("Failed to fetch patients list:", err);
    });
  }, [fetchPatients]);

  // Filter logic based on the real data structure
  const filteredPatients = patients.filter((patient) => {
    const query = searchQuery.toLowerCase();
    
    // Safely extract values since real data might occasionally be missing fields
    const fullName = `${patient.firstName || ''} ${patient.lastName || ''}`.toLowerCase();
    const email = patient.user?.email?.toLowerCase() || '';
    const phone = patient.phoneNumber || '';
    const cnp = patient.cnp || ''; // Added CNP as a highly useful search parameter

    return (
      fullName.includes(query) ||
      email.includes(query) ||
      phone.includes(query) ||
      cnp.includes(query)
    );
  });

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      <div className="flex-1 px-4 pt-6 overflow-y-auto pb-24 max-w-2xl mx-auto w-full">

        <div className="flex flex-col items-center mb-6 mt-4">
          <MdPeople size={50} className="text-blue-500" />
          <h1 className="text-gray-800 text-3xl font-bold mt-2 m-0">Search for a Patient</h1>
          <p className="text-gray-500 text-base mt-1 m-0">Find and manage your patients</p>
        </div>

        <div className="relative mb-6">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MdSearch size={22} className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search by name, email, phone, or CNP..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
          />
        </div>

        <div>
          {/* Conditional Rendering for Loading and Errors */}
          {loading ? (
            <div className="flex justify-center items-center py-10 text-gray-500">
              <div className="animate-pulse flex flex-col items-center">
                <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-2"></div>
                <p>Loading patients...</p>
              </div>
            </div>
          ) : error ? (
            <div className="flex justify-center items-center py-10 text-red-500 bg-red-50 rounded-lg border border-red-100">
              <p>Error: {error}</p>
            </div>
          ) : (
            <List 
              items={filteredPatients}
              type="patient"
              emptyTitle={searchQuery ? 'No patients match your search.' : 'No patients found.'}
              emptySubtitle={searchQuery ? 'Try adjusting your search terms.' : 'Register your first patient to get started.'}
              onAppointmentSelect={(patient) => {
                setSelectedPatientId(patient.id);
                setShowPatientModal(true);
              }}
            />
          )}
        </div>
      </div>
      
      {showPatientModal && (
        <PatientDetailsModal 
          isOpen={showPatientModal}
          onClose={() => setShowPatientModal(false)}
          patientId={selectedPatientId}
        />
      )}
    </div>
  );
};

export default SearchPatients;