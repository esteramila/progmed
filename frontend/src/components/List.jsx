import React from 'react';
import { MdEventAvailable } from 'react-icons/md';
import CardAppointment from './CardAppointment';
import CardDoctor from './CardDoctor';
import CardPatient from './CardPatient';

const List = ({ 
  items, 
  onAppointmentSelect, 
  emptyIconSize = 40,
  emptyTitle = "No items found",
  emptySubtitle = null,
  isDoctor = true,
  type = "appointment" // Allowed options: "appointment" | "doctor" | "patient"
}) => {
  
  if (!items || items.length === 0) {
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
      {items.map((item, index) => (
        <div key={item.id || index}>
          {type === 'appointment' && (
            <CardAppointment 
              appointment={item} 
              onClick={() => onAppointmentSelect(item)}
              isDoctor={isDoctor}
            />
          )}
          {type === 'doctor' && (
            <CardDoctor 
              doctor={item} 
              onClick={() => onAppointmentSelect(item)}
            />
          )}
          {type === 'patient' && (
            <CardPatient 
              patient={item} 
              onClick={() => onAppointmentSelect(item)}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default List;