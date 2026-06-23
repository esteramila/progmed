import React from 'react';
import {
  MdClose,
  MdAccessTime,
  MdCalendarToday,
  MdPerson,
  MdMedicalInformation,
  MdEdit,
  MdDelete,
  MdLocationOn,
  MdMeetingRoom,
  MdAttachMoney,
  MdNotes,
  MdRadioButtonUnchecked
} from 'react-icons/md';

// Passed appointmentData directly as a prop to isolate from asynchronous fetching hooks
const AppointmentDetailsModal = ({ isOpen, onClose, appointmentData: appointment, onEdit, onDelete }) => {

  if (!isOpen || !appointment) return null;

  // Toggle flags manually for UI inspection layout variants
  const isPatientView = !!appointment.doctor_name;
  const isDoctorView = !!appointment.patient_name;

  const formatTime = (time) => {
    if (!time) return 'N/A';
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric',
      month: 'long', 
      day: 'numeric' 
    });
  };

  const calculateDuration = (startTime, endTime) => {
    if (!startTime || !endTime) return 'N/A';
    const [startH, startM] = startTime.split(':').map(Number);
    const [endH, endM] = endTime.split(':').map(Number);
    const startMinutes = startH * 60 + startM;
    const endMinutes = endH * 60 + endM;
    const durationMinutes = endMinutes - startMinutes;
    
    if (durationMinutes < 60) {
      return `${durationMinutes} min`;
    } else {
      const hours = Math.floor(durationMinutes / 60);
      const mins = durationMinutes % 60;
      return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
    }
  };

  const getStatusStyle = (state) => {
    switch (state?.toLowerCase()) {
      case 'scheduled': return 'bg-green-100 text-green-700 border-green-200';
      case 'rescheduled': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'canceled': return 'bg-red-100 text-red-700 border-red-200';
      case 'done': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-40 p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        
        {/* Modal Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-xl font-bold text-gray-800 m-0">Appointment Details</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors border-none bg-transparent cursor-pointer"
          >
            <MdClose size={24} className="text-gray-700" />
          </button>
        </div>

        <div className="px-6 py-4">
          
          {/* Status Badge */}
          <div className="flex justify-center mb-4">
            <span className={`px-4 py-1.5 rounded-full text-sm font-bold border capitalize tracking-wide ${getStatusStyle(appointment.appointment_state)}`}>
              • {appointment.appointment_state || 'Unknown Status'}
            </span>
          </div>

          {/* Appointment Header */}
          <div className="flex flex-col items-center mb-6">
            <div className="rounded-full p-4 mb-3 flex justify-center items-center bg-blue-500/20">
              <MdMedicalInformation size={40} className="text-blue-500" />
            </div>
            <h3 className="text-2xl font-bold m-0 text-center text-gray-800">
              {appointment.service_type}
            </h3>
            <span className="text-lg px-3 py-1 rounded-full mt-2 inline-block text-blue-600 bg-blue-50 font-medium border border-blue-100">
              Duration: {calculateDuration(appointment.start_time, appointment.end_time)}
            </span>
          </div>

          {/* Appointment Date & Time */}
          <div className="mb-6 p-5 rounded-xl bg-gray-50 border border-gray-200">
            <div className="flex items-center mb-2">
              <MdCalendarToday size={20} className="text-blue-500" />
              <span className="text-sm font-semibold ml-3 text-gray-800 uppercase tracking-wider">Date</span>
            </div>
            <p className="text-base ml-8 m-0 text-gray-700 mb-4">
              {formatDate(appointment.appointment_date)}
            </p>

            <div className="flex items-center mb-2">
              <MdAccessTime size={20} className="text-blue-500" />
              <span className="text-sm font-semibold ml-3 text-gray-800 uppercase tracking-wider">Time</span>
            </div>
            <p className="text-base ml-8 m-0 text-gray-700">
              {formatTime(appointment.start_time)} - {formatTime(appointment.end_time)}
            </p>
          </div>

          {/* People Information */}
          <div className="mb-6 p-5 rounded-xl border border-gray-200 bg-white">
            <div className="flex items-center mb-2">
              <MdPerson size={20} className="text-gray-500" />
              <span className="text-sm font-semibold ml-3 text-gray-800 uppercase tracking-wider">
                {isPatientView ? 'Doctor' : 'Patient'}
              </span>
            </div>
            <div className="ml-8 text-left bg-transparent p-0 m-0">
              <p className="text-lg font-bold text-blue-600 m-0">
                {appointment.doctor_name || appointment.patient_name}
              </p>
            </div>
          </div>

          {/* Observations Context */}
          {isDoctorView && appointment.observations && (
            <div className="mb-6 p-5 rounded-xl bg-yellow-50 border border-yellow-200">
              <div className="flex items-center mb-2">
                <MdNotes size={20} className="text-yellow-600" />
                <span className="text-sm font-semibold ml-3 text-yellow-800 uppercase tracking-wider">Patient Notes</span>
              </div>
              <p className="text-base ml-8 m-0 text-yellow-900 italic">
                "{appointment.observations}"
              </p>
            </div>
          )}

          {/* Location, Room, Price Fields */}
          {isPatientView && (
            <div className="mb-8 space-y-4">
              <div className="flex items-start">
                <MdLocationOn size={20} className="text-gray-500 mt-0.5" />
                <div className="ml-3">
                  <span className="text-sm font-semibold text-gray-800 uppercase tracking-wider block">Location</span>
                  <span className="text-base text-gray-700">{appointment.location || 'N/A'}</span>
                </div>
              </div>
              
              <div className="flex items-start">
                <MdMeetingRoom size={20} className="text-gray-500 mt-0.5" />
                <div className="ml-3">
                  <span className="text-sm font-semibold text-gray-800 uppercase tracking-wider block">Room</span>
                  <span className="text-base text-gray-700">{appointment.room || 'N/A'}</span>
                </div>
              </div>

              <div className="flex items-start">
                <MdAttachMoney size={20} className="text-gray-500 mt-0.5" />
                <div className="ml-3">
                  <span className="text-sm font-semibold text-gray-800 uppercase tracking-wider block">Estimated Price</span>
                  <span className="text-base font-medium text-green-600">{appointment.price || 'N/A'}</span>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-gray-100">
            {onEdit && (
              <button
                onClick={() => onEdit(appointment)}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold border-none cursor-pointer"
              >
                <MdEdit size={18} />
                Edit
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(appointment)}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors font-semibold border border-red-200 cursor-pointer"
              >
                <MdDelete size={18} />
                Cancel
              </button>
            )}
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2.5 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors font-semibold border-none cursor-pointer"
            >
              Close
            </button>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default AppointmentDetailsModal;