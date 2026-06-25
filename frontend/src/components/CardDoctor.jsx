import React from 'react';
import { 
  MdLocalHospital, 
  MdLocationOn, 
  MdChevronRight 
} from 'react-icons/md';

const CardDoctor = ({ doctor, onClick }) => {
  const doctorName = `Dr. ${doctor.firstName || ''} ${doctor.lastName || ''}`;
  
  // Grabs the primary specialty name from services array fallback
  const specialty = doctor.services?.[0]?.name || 'General Practitioner';
  
  // Extracts the real nested object fields
  const city = doctor.location?.city || 'N/A';
  const address = doctor.location 
    ? `Str. ${doctor.location.street || ''} Nr. ${doctor.location.buildingNumber || ''}`
    : 'N/A';

  return (
    <button 
      type="button"
      className="w-full text-left rounded-lg shadow-sm p-4 mb-3 border border-gray-200 bg-white relative cursor-pointer hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/40"
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-2 pr-6">
        <div className="flex items-center">
          <MdLocalHospital size={24} className="text-blue-500 shrink-0" />
          <span className="text-gray-800 text-lg font-semibold ml-2 break-words">
            {doctorName}
          </span>
        </div>
        <span className="text-sm px-2 py-1 rounded whitespace-nowrap text-blue-500 bg-blue-50 font-medium">
          {specialty}
        </span>
      </div>
      
      <div className="flex flex-col gap-1">
        <div className="flex items-start">
          <MdLocationOn size={16} className="text-gray-500 shrink-0 mt-[2px]" />
          <span className="text-gray-500 text-sm ml-2 break-words">
            {city}, {address}
          </span>
        </div>
      </div>
      
      <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
        <MdChevronRight size={20} className="text-gray-500" />
      </div>
    </button>
  );
};

export default CardDoctor;