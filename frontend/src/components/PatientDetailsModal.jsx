import React from 'react';
import { 
  MdPerson, MdClose,
  MdEmail, MdPhone, MdLocationOn, 
  MdHistory, MdCheckCircle,
  MdCalendarToday, MdPersonOutline
} from 'react-icons/md';

const PatientDetailsModal = ({ isOpen, onClose, patientId }) => {
  // Static mock data replacing the usePatientDetails hook
  const patient = {
    patient_name: "Jane Doe",
    email: "jane.doe@example.com",
    phone_number: "+40 722 123 456",
    location: "Sibiu, Romania",
    history: [
      {
        id: 'h1',
        service_type: "General Consultation",
        date: "2026-05-15T09:00:00Z",
        doctor_name: "Dr. Sarah Jenkins"
      },
      {
        id: 'h2',
        service_type: "Cardiology Review",
        date: "2025-11-20T14:30:00Z",
        doctor_name: "Dr. Marcus Webb"
      }
    ]
  };

  // Format date helper
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto flex flex-col">
        
        {/* Modal Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-xl font-bold text-gray-800 m-0">Patient Details</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors border-none bg-transparent cursor-pointer"
          >
            <MdClose size={24} className="text-gray-700" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="px-6 py-4 flex-1">
          {!patient ? (
            <div className="flex flex-col justify-center items-center py-12">
              <MdPersonOutline size={48} className="text-gray-400" />
              <p className="text-lg mt-4 m-0 text-gray-500">Patient not found</p>
            </div>
          ) : (
            <>
              {/* Patient Header */}
              <div className="flex flex-col items-center mb-8">
                <div className="rounded-full p-4 mb-3 flex justify-center items-center bg-blue-500/10 border border-blue-100">
                  <MdPerson size={48} className="text-blue-500" />
                </div>
                <h3 className="text-2xl font-bold m-0 text-center text-gray-800">{patient.patient_name}</h3>
              </div>

              {/* Contact Information */}
              <div className="mb-8 p-5 rounded-xl bg-gray-50 border border-gray-100">
                <h4 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-4 m-0">Contact Details</h4>
                
                <div className="flex flex-col gap-4">
                  <div className="flex items-center">
                    <div className="bg-white p-2 rounded shadow-sm shrink-0">
                      <MdEmail size={18} className="text-gray-500" />
                    </div>
                    <span className="text-base font-medium ml-3 flex-1 break-all text-gray-700">{patient.email}</span>
                  </div>
                  
                  <div className="flex items-center">
                    <div className="bg-white p-2 rounded shadow-sm shrink-0">
                      <MdPhone size={18} className="text-gray-500" />
                    </div>
                    <span className="text-base font-medium ml-3 flex-1 text-gray-700">{patient.phone_number}</span>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-white p-2 rounded shadow-sm shrink-0 mt-0.5">
                      <MdLocationOn size={18} className="text-gray-500" />
                    </div>
                    <span className="text-base font-medium ml-3 flex-1 text-gray-700">{patient.location}</span>
                  </div>
                </div>
              </div>

              {/* Appointment History */}
              <div>
                <div className="flex items-center mb-4">
                  <MdHistory size={24} className="text-gray-700" />
                  <h4 className="text-lg font-bold text-gray-800 ml-2 m-0">Clinic History</h4>
                </div>
                
                {patient.history && patient.history.length > 0 ? (
                  <div className="space-y-3">
                    {patient.history.map((record) => (
                      <div key={record.id} className="flex items-start p-4 border border-gray-200 rounded-xl bg-white hover:border-blue-300 transition-colors">
                        
                        {/* Status Icon */}
                        <div className="shrink-0 mr-4 mt-1">
                          <MdCheckCircle size={24} className="text-green-500" />
                        </div>
                        
                        {/* Record Details */}
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-1">
                            <h5 className="text-base font-bold text-gray-800 m-0">{record.service_type}</h5>
                            <span className="text-sm text-gray-500 flex items-center gap-1">
                              <MdCalendarToday size={14} />
                              {formatDate(record.date)}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 m-0 mt-1">
                            Seen by: <span className="font-medium">{record.doctor_name}</span>
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 text-center border border-dashed border-gray-300 rounded-xl bg-gray-50">
                    <p className="text-gray-500 m-0">No past appointments found for this patient.</p>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors font-semibold border-none cursor-pointer"
          >
            Close Profile
          </button>
        </div>

      </div>
    </div>
  );
};

export default PatientDetailsModal;