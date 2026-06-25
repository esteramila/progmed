import React from 'react';
import { 
  MdPerson, 
  MdEmail, 
  MdPhone,
  MdChevronRight 
} from 'react-icons/md';

const CardPatient = ({ patient, onClick }) => {
  const patientName = `${patient.firstName || ''} ${patient.lastName || ''}`;
  const email = patient.user?.email || 'No email provided';
  const phone = patient.phoneNumber || 'N/A';
  
  // Real-time structural system age calculators
  const calculateAge = (birthDateString) => {
    if (!birthDateString) return 'N/A';
    const birthDate = new Date(birthDateString);
    const referenceDay = new Date('2026-06-23'); 
    let age = referenceDay.getFullYear() - birthDate.getFullYear();
    const monthDiff = referenceDay.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && referenceDay.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  return (
    <button 
      type="button"
      className="w-full text-left rounded-lg shadow-sm p-4 mb-3 border border-gray-200 bg-white relative cursor-pointer hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/40"
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-2 pr-6">
        <div className="flex items-center">
          <MdPerson size={24} className="text-blue-500 shrink-0" />
          <span className="text-gray-800 text-lg font-semibold ml-2 break-words">
            {patientName}
          </span>
        </div>
        <span className="text-sm px-2 py-1 rounded whitespace-nowrap text-blue-500 bg-blue-50 capitalize font-medium">
          {calculateAge(patient.birthDate)} yrs • {patient.gender?.toLowerCase()}
        </span>
      </div>
      
      <div className="flex flex-col gap-1">
        <div className="flex items-center">
          <MdEmail size={16} className="text-gray-500 shrink-0 mt-[2px]" />
          <span className="text-gray-500 text-sm ml-2 break-words">
            {email}
          </span>
        </div>
        <div className="flex items-center mt-1">
          <MdPhone size={16} className="text-gray-500 shrink-0 mt-[2px]" />
          <span className="text-gray-500 text-sm ml-2 break-words">
            {phone}
          </span>
        </div>
      </div>
      
      <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
        <MdChevronRight size={20} className="text-gray-500" />
      </div>
    </button>
  );
};

export default CardPatient;