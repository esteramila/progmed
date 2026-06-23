import React, { useState } from 'react';
import { 
  MdPeople, 
  MdPersonOutline,
  MdSearch
} from 'react-icons/md';
import DoctorDetailsModal from '../components/DoctorDetailsModal';
import CardDoctor from '../components/CardDoctor';

const SearchDoctors = () => {
  // Mock data replacing the useUserList hook
  const doctors = [
    { id: '1', name: 'Dr. Sarah Jenkins', city: 'Sibiu', address: '123 Health Ave', doctorType: 'Cardiologist' },
    { id: '2', name: 'Dr. Marcus Webb', city: 'Bucharest', address: '45 Wellness Blvd', doctorType: 'Neurologist' },
    { id: '3', name: 'Dr. Elena Popa', city: 'Cluj-Napoca', address: '88 Med St', doctorType: 'Pediatrician' }
  ];

  // Local UI State
  const [showDoctorModal, setShowDoctorModal] = useState(false);
  const [selectedDoctorId, setSelectedDoctorId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Filter doctors based on search query
  const filteredDoctors = doctors.filter((doctor) => {
    const query = searchQuery.toLowerCase();
    return (
      doctor.name.toLowerCase().includes(query) ||
      doctor.city.toLowerCase().includes(query) ||
      doctor.doctorType.toLowerCase().includes(query) ||
      doctor.address.toLowerCase().includes(query)
    );
  });

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      <div className="flex-1 px-4 pt-6 overflow-y-auto pb-24 max-w-2xl mx-auto w-full">

        {/* Header */}
        <div className="flex flex-col items-center mb-6 mt-4">
          <MdPeople size={50} className="text-blue-500" />
          <h1 className="text-gray-800 text-3xl font-bold mt-2 m-0">Search for your Doctor</h1>
          <p className="text-gray-500 text-base mt-1 m-0">What do you need help with?</p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MdSearch size={22} className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search by name, city, or specialization..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
          />
        </div>

        {/* Doctors List */}
        <div>
          {filteredDoctors.length > 0 ? (
            <div className="flex flex-col">
              {filteredDoctors.map(doctor => (
                <CardDoctor 
                  key={doctor.id} 
                  doctor={doctor} 
                  onClick={() => {
                    setSelectedDoctorId(doctor.id);
                    setShowDoctorModal(true);
                  }} 
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12">
              <MdPersonOutline size={64} className="text-gray-500" />
              <p className="text-gray-500 text-lg mt-4 font-medium m-0">
                {searchQuery ? 'No doctors match your search.' : 'No doctors found.'}
              </p>
              <p className="text-gray-500 text-sm mt-1 m-0">
                {!searchQuery && 'Add your first doctor to get started'}
                {searchQuery && 'Try adjusting your search terms'}
              </p>
            </div>
          )}
        </div>
      </div>
      
      {/* Doctor Details Modal */}
      {showDoctorModal && (
        <DoctorDetailsModal 
          isOpen={showDoctorModal}
          onClose={() => setShowDoctorModal(false)}
          doctorId={selectedDoctorId}
        />
      )}
    </div>
  );
};

export default SearchDoctors;