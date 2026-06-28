import React, { useState } from 'react';
import { 
  MdPeople, 
  MdSearch
} from 'react-icons/md';
import DoctorDetailsModal from '../components/DoctorDetailsModal';
import List from '../components/List';
import { useDoctors } from '../hooks/useDoctors'; // Adjust the import path as needed

const SearchDoctors = () => {
  // 1. Replace local state and useEffect with the custom hook
  // We rename 'loading' to 'isLoading' to match your existing JSX
  const { doctors, loading: isLoading, error } = useDoctors();

  // 2. State for UI interactions remains the same
  const [showDoctorModal, setShowDoctorModal] = useState(false);
  const [selectedDoctorId, setSelectedDoctorId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // 3. Filter logic remains exactly the same
  const filteredDoctors = doctors.filter((doctor) => {
    const query = searchQuery.toLowerCase();
    
    // Safely extract values since real data might occasionally be missing fields
    const fullName = `${doctor.firstName || ''} ${doctor.lastName || ''}`.toLowerCase();
    const city = doctor.location?.city?.toLowerCase() || '';
    const street = doctor.location?.street?.toLowerCase() || '';
    const serviceType = doctor.services?.[1]?.name?.toLowerCase() || '';

    return (
      fullName.includes(query) ||
      city.includes(query) ||
      street.includes(query) ||
      serviceType.includes(query)
    );
  });

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      <div className="flex-1 px-4 pt-6 overflow-y-auto pb-24 max-w-2xl mx-auto w-full">

        <div className="flex flex-col items-center mb-6 mt-4">
          <MdPeople size={50} className="text-blue-500" />
          <h1 className="text-gray-800 text-3xl font-bold mt-2 m-0">Search for your Doctor</h1>
          <p className="text-gray-500 text-base mt-1 m-0">What do you need help with?</p>
        </div>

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

        <div>
          {/* Conditional Rendering for Loading and Errors */}
          {isLoading ? (
            <div className="flex justify-center items-center py-10 text-gray-500">
              <p>Loading doctors...</p>
            </div>
          ) : error ? (
            <div className="flex justify-center items-center py-10 text-red-500">
              <p>Error: {error}</p>
            </div>
          ) : (
            <List 
              items={filteredDoctors}
              type="doctor"
              emptyTitle={searchQuery ? 'No doctors match your search.' : 'No doctors found.'}
              emptySubtitle={searchQuery ? 'Try adjusting your search terms' : 'Add your first doctor to get started'}
              onAppointmentSelect={(doctor) => {
                setSelectedDoctorId(doctor.id);
                setShowDoctorModal(true);
              }}
            />
          )}
        </div>
      </div>
      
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