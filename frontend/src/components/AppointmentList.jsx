import React from 'react';
import { MdEventAvailable, MdAccessTime } from 'react-icons/md';
import CardAppointment from './CardAppointment';

const AppointmentList = ({ 
  appointments, 
  onAppointmentSelect, 
  emptyIconSize = 40,
  emptyTitle = "No appointments",
  emptySubtitle = null
}) => {
  
  if (!appointments || appointments.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center py-8">
        <MdEventAvailable size={emptyIconSize} className="text-gray-400" />
        <p className="text-lg mt-3 m-0 font-medium text-gray-500">
          {emptyTitle}
        </p>
        {emptySubtitle && (
          <p className="text-sm mt-1 m-0 text-center max-w-xs text-gray-500">
            {emptySubtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {appointments.map((item, index) => (
        <div key={`${item.patient_id}-${item.start_time}-${index}`}>
          <CardAppointment 
            appointment={item} 
            index={index}
            onClick={() => onAppointmentSelect(item)}
          />
        </div>
      ))}
    </div>
  );
};

export default AppointmentList;