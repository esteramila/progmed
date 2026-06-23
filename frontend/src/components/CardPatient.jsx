import React from 'react';
import { 
  MdPerson, 
  MdEmail, 
  MdPhone,
  MdChevronRight 
} from 'react-icons/md';

const CardPatient = ({ patient, onClick }) => {
  return (
    <button 
      className="w-full text-left rounded-lg shadow-sm p-4 mb-3 border border-gray-200 bg-white relative cursor-pointer hover:bg-gray-50 transition-colors"
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-2 pr-6">
        <div className="flex items-center">
          <MdPerson size={24} className="text-blue-500 shrink-0" />
          <span className="text-gray-800 text-lg font-semibold ml-2 break-words">
            {patient.name}
          </span>
        </div>
        <span className="text-sm px-2 py-1 rounded whitespace-nowrap text-blue-500 bg-blue-50">
          {patient.age} yrs • {patient.gender}
        </span>
      </div>
      
      <div className="flex flex-col gap-1">
        <div className="flex items-center">
          <MdEmail size={16} className="text-gray-500 shrink-0 mt-[2px]" />
          <span className="text-gray-500 text-sm ml-2 break-words">
            {patient.email}
          </span>
        </div>
        <div className="flex items-center mt-1">
          <MdPhone size={16} className="text-gray-500 shrink-0 mt-[2px]" />
          <span className="text-gray-500 text-sm ml-2 break-words">
            {patient.phone}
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