import React, { useState } from 'react';
import { 
  MdPeople, 
  MdPersonOutline,
  MdSearch
} from 'react-icons/md';
import PatientDetailsModal from '../components/PatientDetailsModal';
import CardPatient from '../components/CardPatient';

const SearchPatients = () => {
  // Mock data replacing the useUserList hook
  const patients = [
    { id: '1', name: 'John Doe', email: 'john.doe@email.com', phone: '+40 712 345 678', age: 34, gender: 'Male' },
    { id: '2', name: 'Alice Smith', email: 'alice.smith@email.com', phone: '+40 789 654 321', age: 28, gender: 'Female' },
    { id: '3', name: 'Robert Johnson', email: 'robert.j@email.com', phone: '+40 755 111 222', age: 52, gender: 'Male' }
  ];

  // Local UI State
  const [showPatientModal, setShowPatientModal] = useState(false);
  const [selectedPatientId, setSelectedPatientId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Filter patients based on search query (name, email, phone)
  const filteredPatients = patients.filter((patient) => {
    const query = searchQuery.toLowerCase();
    return (
      patient.name?.toLowerCase().includes(query) ||
      patient.email?.toLowerCase().includes(query) ||
      patient.phone?.toLowerCase().includes(query)
    );
  });

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      <div className="flex-1 px-4 pt-6 overflow-y-auto pb-24 max-w-2xl mx-auto w-full">

        {/* Header */}
        <div className="flex flex-col items-center mb-6 mt-4">
          <MdPeople size={50} className="text-blue-500" />
          <h1 className="text-gray-800 text-3xl font-bold mt-2 m-0">Search for a Patient</h1>
          <p className="text-gray-500 text-base mt-1 m-0">Find and manage your patients</p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MdSearch size={22} className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search by name, email, or phone number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
          />
        </div>

        {/* Patients List */}
        <div>
          {filteredPatients.length > 0 ? (
            <div className="flex flex-col">
              {filteredPatients.map(patient => (
                <CardPatient 
                  key={patient.id} 
                  patient={patient} 
                  onClick={() => {
                    setSelectedPatientId(patient.id);
                    setShowPatientModal(true);
                  }} 
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12">
              <MdPersonOutline size={64} className="text-gray-500" />
              <p className="text-gray-500 text-lg mt-4 font-medium m-0">
                {searchQuery ? 'No patients match your search.' : 'No patients found.'}
              </p>
              <p className="text-gray-500 text-sm mt-1 m-0">
                {!searchQuery && 'Register your first patient to get started'}
                {searchQuery && 'Try adjusting your search terms'}
              </p>
            </div>
          )}
        </div>
      </div>
      
      {/* Patient Details Modal */}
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