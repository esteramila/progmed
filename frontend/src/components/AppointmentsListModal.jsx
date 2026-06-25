import React from 'react';
import { MdClose, MdAdd } from 'react-icons/md';
import List from './List';
import { useNavigate } from 'react-router-dom';

const AppointmentsListModal = ({
  isOpen,
  onClose,
  selectedDay,
  appointments,
  formatSelectedDate,
  onAppointmentSelect,
}) => {
  // 1. ALL HOOKS MUST BE CALLED FIRST
  const navigate = useNavigate();

  // 2. THEN CONDITIONAL RETURNS
  if (!isOpen || !selectedDay) return null;

  const handleBookNewAppointment = () => {
    onClose();
    
    // 3. Pass the selected date via router state
    navigate('/progmed/new-appointment', { 
      state: { selectedDate: selectedDay.fullDate } 
    });
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black/50 z-50 p-4">
      <div className="rounded-lg p-6 w-full max-w-md shadow-xl overflow-y-auto max-h-[90vh] bg-white border border-gray-200 flex flex-col">
        
        {/* Identity Row Wrapper */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex-1">
            <h3 className="text-lg font-semibold m-0 text-gray-800">
              {formatSelectedDate(selectedDay)}
            </h3>
            <p className="text-sm text-gray-600 m-0 mt-1">
              {appointments.length} appointment{appointments.length !== 1 ? 's' : ''}
            </p>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="p-2 bg-transparent border-none cursor-pointer hover:bg-gray-100 rounded-full transition-colors"
          >
            <MdClose size={24} className="text-gray-500" />
          </button>
        </div>

        {/* Appointments List */}
        <div className="flex-1 overflow-y-auto mb-4">
          <List 
            items={appointments}
            onAppointmentSelect={(item) => {
              onClose();
              onAppointmentSelect(item);
            }}
            emptyIconSize={40}
            emptyTitle="No appointments for this day"
          />
        </div>

        {/* Dialog Control Anchor Foot */}
        <div className="pt-4 border-t border-gray-100 mt-auto">
          <button
            type="button"
            onClick={handleBookNewAppointment}
            className="w-full flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-4 rounded-lg shadow-sm transition-colors border-none cursor-pointer"
          >
            <MdAdd size={20} />
            New Appointment
          </button>
        </div>

      </div>
    </div>
  );
};

export default AppointmentsListModal;