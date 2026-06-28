import React from 'react';
import {
  MdAccessTime,
  MdCalendarToday,
  MdPerson,
  MdMedicalInformation,
  MdEdit,
  MdLocationOn,
  MdMeetingRoom,
  MdAttachMoney,
  MdNotes
} from 'react-icons/md';

import BaseModal from './ui/BaseModal';
import { useNavigate } from 'react-router-dom'; 

const AppointmentDetailsModal = ({ 
  isOpen, 
  onClose, 
  appointmentData: appointment, 
  onEdit, 
  onDoctorClick,
  onPatientClick
}) => {
  const navigate = useNavigate();

  // Dynamically check the logged-in user's role
  const userProfileString = localStorage.getItem('userProfile');
  const currentUser = userProfileString ? JSON.parse(userProfileString) : null;
  const isDoctorView = currentUser?.role === 'DOCTOR';

  if (!isOpen || !appointment) return null;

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

  // Fix: Parse YYYY-MM-DD explicitly so dates don't shift backward a day in negative timezones
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const [year, month, day] = dateString.substring(0, 10).split('-');
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric',
      month: 'long', 
      day: 'numeric' 
    });
  };

  const calculateDuration = (start, end) => {
    if (!start || !end) return 'N/A';
    const durationMinutes = Math.round((new Date(end) - new Date(start)) / 60000);
    return `${durationMinutes} min`;
  };

  const getStatusStyle = (state) => {
    switch (state?.toUpperCase()) {
      case 'SCHEDULED': return 'bg-green-100 text-green-700 border-green-200';
      case 'RESCHEDULED': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'CANCELED':
      case 'CANCELLED': return 'bg-red-100 text-red-700 border-red-200';
      case 'COMPLETED': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const loc = appointment.doctor?.location;
  const fullAddress = loc 
    ? `${loc.city}, Str. ${loc.street} Nr. ${loc.buildingNumber || ''}${loc.floor ? `, Etaj ${loc.floor}` : ''}`
    : 'N/A';

  const modalFooter = (
    <>
      {onEdit && (
        <button
          onClick={() => navigate("/progmed/edit-appointment", { state: appointment })}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold border-none cursor-pointer"
        >
          <MdEdit size={18} />
          Edit
        </button>
      )}
      <button
        onClick={onClose}
        className="flex-1 px-4 py-2.5 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors font-semibold border-none cursor-pointer"
      >
        Close
      </button>
    </>
  );

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Appointment Details"
      footer={modalFooter}
    >
      <div className="flex justify-center mb-4">
        <span className={`px-4 py-1.5 rounded-full text-sm font-bold border capitalize tracking-wide ${getStatusStyle(appointment.status)}`}>
          • {appointment.status || 'Unknown'}
        </span>
      </div>

      <div className="flex flex-col items-center mb-6">
        <div className="rounded-full p-4 mb-3 flex justify-center items-center bg-blue-500/20">
          <MdMedicalInformation size={40} className="text-blue-500" />
        </div>
        <h3 className="text-2xl font-bold m-0 text-center text-gray-800">
          {appointment.service?.name} 
        </h3>
        <span className="text-lg px-3 py-1 rounded-full mt-2 inline-block text-blue-600 bg-blue-50 font-medium border border-blue-100">
          Duration: {calculateDuration(appointment.startTime, appointment.endTime)}
        </span>
      </div>

      <div className="mb-6 p-5 rounded-xl bg-gray-50 border border-gray-200">
        <div className="flex items-center mb-2">
          <MdCalendarToday size={20} className="text-blue-500" />
          <span className="text-sm font-semibold ml-3 text-gray-800 uppercase tracking-wider">Date</span>
        </div>
        <p className="text-base ml-8 m-0 text-gray-700 mb-4">
          {formatDate(appointment.appointmentDate)}
        </p>

        <div className="flex items-center mb-2">
          <MdAccessTime size={20} className="text-blue-500" />
          <span className="text-sm font-semibold ml-3 text-gray-800 uppercase tracking-wider">Time</span>
        </div>
        <p className="text-base ml-8 m-0 text-gray-700">
          {formatTime(appointment.startTime)} - {formatTime(appointment.endTime)}
        </p>
      </div>

      <div className="mb-6 p-5 rounded-xl border border-gray-200 bg-white">
        <div className="flex items-center mb-2">
          <MdPerson size={20} className="text-gray-500" />
          <span className="text-sm font-semibold ml-3 text-gray-800 uppercase tracking-wider">
            {isDoctorView ? 'Patient Details' : 'Assigned Doctor'}
          </span>
        </div>
        <div className="ml-8 text-left bg-transparent p-0 m-0">
          {isDoctorView ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                if (onPatientClick) onPatientClick(appointment.patient?.id);
              }}
              className="text-lg font-bold text-blue-600 m-0 p-0 bg-transparent border-none cursor-pointer hover:underline text-left"
            >
              {appointment.patient?.firstName} {appointment.patient?.lastName}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onClose();
                if (onDoctorClick) onDoctorClick(appointment.doctor?.id);
              }}
              className="text-lg font-bold text-blue-600 m-0 p-0 bg-transparent border-none cursor-pointer hover:underline text-left"
            >
              Dr. {appointment.doctor?.firstName} {appointment.doctor?.lastName}
            </button>
          )}
        </div>
      </div>

      {appointment.notes && (
        <div className="mb-6 p-5 rounded-xl bg-yellow-50 border border-yellow-200">
          <div className="flex items-center mb-2">
            <MdNotes size={20} className="text-yellow-600" />
            <span className="text-sm font-semibold ml-3 text-yellow-800 uppercase tracking-wider">Appointment Notes</span>
          </div>
          <p className="text-base ml-8 m-0 text-yellow-900 italic">
            "{appointment.notes}"
          </p>
        </div>
      )}

      <div className="mb-2 space-y-4">
        <div className="flex items-start">
          <MdLocationOn size={20} className="text-gray-500 mt-0.5" />
          <div className="ml-3">
            <span className="text-sm font-semibold text-gray-800 uppercase tracking-wider block">Clinic Location</span>
            <span className="text-base text-gray-700">{fullAddress}</span>
          </div>
        </div>
        
        <div className="flex items-start">
          <MdMeetingRoom size={20} className="text-gray-500 mt-0.5" />
          <div className="ml-3">
            <span className="text-sm font-semibold text-gray-800 uppercase tracking-wider block">Room / Cabinet</span>
            <span className="text-base text-gray-700">{loc?.roomNumber || 'N/A'}</span>
          </div>
        </div>

        <div className="flex items-start">
          <MdAttachMoney size={20} className="text-gray-500 mt-0.5" />
          <div className="ml-3">
            <span className="text-sm font-semibold text-gray-800 uppercase tracking-wider block">Price</span>
            <span className="text-base font-medium text-green-600">
              {appointment.service?.price ? `${appointment.service.price} RON` : 'N/A'}
            </span>
          </div>
        </div>
      </div>
    </BaseModal>
  );
};

export default AppointmentDetailsModal;