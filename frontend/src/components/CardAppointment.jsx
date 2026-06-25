import React from 'react';
import { MdAccessTime } from 'react-icons/md';

const CardAppointment = ({ appointment, onClick, isDoctor = true }) => {
  
  // Fix: Extract time directly from string to bypass local timezone shifts
  const formatTime = (dateString) => {
    if (!dateString) return 'N/A'; 
    if (dateString.includes('T')) {
      const timePart = dateString.substring(11, 16);
      const [hourStr, minuteStr] = timePart.split(':');
      const h = parseInt(hourStr, 10);
      const ampm = h >= 12 ? 'PM' : 'AM';
      const formattedHour = h % 12 || 12;
      return `${formattedHour}:${minuteStr} ${ampm}`;
    }
    return dateString;
  };

  // Determine whose name to show
  const displayName = isDoctor 
    ? (appointment.patient ? `${appointment.patient.firstName} ${appointment.patient.lastName}` : 'Unknown Patient')
    : (appointment.doctor ? `Dr. ${appointment.doctor.firstName} ${appointment.doctor.lastName}` : 'Unknown Doctor');
    
  // Updated to match your JSON structure (appointment.service)
  const displayService = appointment.service?.name || 'General Consultation';
  const displayTime = appointment.startTime;

  return (
    <button 
      type="button"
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
            <span className="text-xs font-medium text-blue-600 uppercase tracking-wider text-[10px]">
              {appointment.status || 'SCHEDULED'}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
};

export default CardAppointment;