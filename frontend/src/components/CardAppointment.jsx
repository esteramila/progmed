import React from 'react';
import { MdAccessTime } from 'react-icons/md';

const CardAppointment = ({ appointment, index, onClick }) => {
  // Cleaned up time formatter to support both raw "14:30" and pre-formatted "10:00 AM" structures
  const formatTime = (time) => {
    if (!time) return 'N/A'; 
    
    // If the mock data is already formatted with AM/PM, just return it
    if (time.includes('AM') || time.includes('PM')) return time;
    
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  // Safe data fallbacks to handle both standard types and your mockup data keys
  const displayName = appointment.patient_name || appointment.doctor_name || 'Unknown Person';
  const displayService = appointment.service_type || appointment.structural_type || 'General';
  const displayTime = appointment.start_time || appointment.time;

  return (
    <button 
      type="button"
      key={`${displayName.replace(/\s+/g, '')}_${index}`}
      className="w-full text-left rounded-xl p-4 mb-3 shadow-sm border cursor-pointer hover:bg-gray-50 transition-colors bg-white border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
      onClick={onClick}
    >
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <p className="text-lg font-semibold m-0 text-gray-800">
            {displayName}
          </p>
          <p className="text-sm mt-1 m-0 text-gray-500">
            Service: {displayService}
          </p>
        </div>
        
        <div className="flex flex-col items-end">
          <div className="flex items-center">
            <MdAccessTime size={16} className="text-gray-500" />
            <span className="text-base font-medium ml-1 text-gray-800">
              {formatTime(displayTime)}
            </span>
          </div>
          
          <div className="mt-2 px-2 py-1 rounded-full bg-blue-500/20">
            <span className="text-xs font-medium text-blue-500">
              {appointment.patient_name ? 'Patient' : 'Doctor'}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
};

export default CardAppointment;