import React from 'react';
import { 
  MdPersonOutline, MdPerson, MdClose,
  MdEmail, MdPhone, MdLocationOn, MdHome, MdWork,
  MdSchedule, MdAttachMoney, MdEventAvailable 
} from 'react-icons/md';

const DoctorDetailsModal = ({ isOpen, onClose, doctorId }) => {
  // Static mock data replacing the useDoctorDetails hook
  const doctor = {
    id: doctorId || '1',
    name: "Dr. Sarah Jenkins",
    doctorType: "Cardiologist",
    email: "sarah.jenkins@hospital.com",
    phone: "+40 722 123 456",
    city: "Sibiu",
    address: "123 Health Ave, Medical Center",
    experience: "15 years of experience in clinical cardiology, specializing in preventative care and advanced echocardiography.",
    specializations: ["Cardiology", "Echocardiography", "Internal Medicine"],
    workingHours: "Mon - Fri: 09:00 AM - 05:00 PM",
    consultationFee: "200 RON / session"
  };

  const handleBookAppointment = () => {
    // Replaced router navigation with a simple alert/close for UI testing
    alert(`Booking appointment with ${doctor.name}...`);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto flex flex-col">
        
        {/* Modal Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-xl font-bold text-gray-800 m-0">Doctor Details</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors border-none bg-transparent cursor-pointer"
          >
            <MdClose size={24} className="text-gray-700" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="px-6 py-4 flex-1">
          {!doctor ? (
            <div className="flex flex-col justify-center items-center py-8">
              <MdPersonOutline size={48} className="text-gray-500" />
              <p className="text-lg mt-4 m-0 text-gray-500">Doctor not found</p>
            </div>
          ) : (
            <>
              {/* Doctor Info */}
              <div className="flex flex-col items-center mb-6">
                <div className="rounded-full p-4 mb-3 flex justify-center items-center bg-blue-500/20">
                  <MdPerson size={40} className="text-blue-500" />
                </div>
                <h3 className="text-2xl font-bold m-0 text-center text-gray-800">{doctor.name}</h3>
                <span className="text-lg px-3 py-1 rounded-full mt-2 inline-block text-blue-500 bg-blue-500/20">
                  {doctor.doctorType}
                </span>
              </div>

              {/* Basic Information */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold m-0 text-gray-800 mb-3">Basic Information</h4>
                
                <div className="flex flex-col gap-3">
                  <div className="flex items-center">
                    <MdEmail size={20} className="shrink-0 text-gray-500" />
                    <span className="text-sm ml-3 flex-1 break-all text-gray-500">{doctor.email}</span>
                  </div>
                  
                  <div className="flex items-center">
                    <MdPhone size={20} className="shrink-0 text-gray-500" />
                    <span className="text-sm ml-3 flex-1 text-gray-500">{doctor.phone}</span>
                  </div>
                  
                  <div className="flex items-center">
                    <MdLocationOn size={20} className="shrink-0 text-gray-500" />
                    <span className="text-sm ml-3 flex-1 text-gray-500">{doctor.city}</span>
                  </div>
                  
                  <div className="flex items-center">
                    <MdHome size={20} className="shrink-0 text-gray-500" />
                    <span className="text-sm ml-3 flex-1 text-gray-500">{doctor.address}</span>
                  </div>
                </div>
              </div>

              {/* Professional Information */}
              {doctor.experience && (
                <div className="mb-6">
                  <h4 className="text-lg font-semibold m-0 text-gray-800 mb-3">Professional Information</h4>
                  <div className="mb-3">
                    <div className="flex items-center mb-1">
                      <MdWork size={20} className="text-gray-500" />
                      <span className="text-sm font-medium ml-3 text-gray-800">Experience</span>
                    </div>
                    <p className="text-sm ml-8 m-0 text-gray-500">{doctor.experience}</p>
                  </div>
                </div>
              )}

              {/* Specializations */}
              {doctor.specializations && doctor.specializations.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-lg font-semibold m-0 text-gray-800 mb-3">Specializations</h4>
                  <div className="flex flex-wrap gap-2">
                    {doctor.specializations.map((spec, index) => (
                      <span key={index} className="px-3 py-1 rounded-full text-sm inline-block bg-green-500/20 text-green-600">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Practice Information */}
              {(doctor.workingHours || doctor.consultationFee) && (
                <div className="mb-6">
                  <h4 className="text-lg font-semibold m-0 text-gray-800 mb-3">Practice Information</h4>
                  
                  {doctor.workingHours && (
                    <div className="mb-3">
                      <div className="flex items-center mb-1">
                        <MdSchedule size={20} className="text-gray-500" />
                        <span className="text-sm font-medium ml-3 text-gray-800">Working Hours</span>
                      </div>
                      <p className="text-sm ml-8 m-0 text-gray-500">{doctor.workingHours}</p>
                    </div>
                  )}
                  
                  {doctor.consultationFee && (
                    <div>
                      <div className="flex items-center mb-1">
                        <MdAttachMoney size={20} className="text-gray-500" />
                        <span className="text-sm font-medium ml-3 text-gray-800">Consultation Fee</span>
                      </div>
                      <p className="text-sm ml-8 m-0 text-gray-500">{doctor.consultationFee}</p>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>

        {/* Modal Footer with Book Appointment Button */}
        {doctor && (
          <div className="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4 flex justify-end">
            <button
              onClick={handleBookAppointment}
              className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-6 rounded-xl shadow-sm transition-colors border-none cursor-pointer w-full justify-center sm:w-auto text-base"
            >
              <MdEventAvailable size={22} />
              Book Appointment
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default DoctorDetailsModal;