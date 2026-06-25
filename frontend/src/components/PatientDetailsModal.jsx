import React from 'react';
import { 
  MdPerson, 
  MdPhone, 
  MdHistory, 
  MdCheckCircle,
  MdCalendarToday, 
  MdPersonOutline
} from 'react-icons/md';
import BaseModal from './ui/BaseModal'; 

const PatientDetailsModal = ({ isOpen, onClose, patientId }) => {
  // Mock data utilizing the actual Backend shapes
  const patient = {
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phoneNumber: "+40722222222",
    cnp: "1950412123456",
    history: [
      {
        id: 8,
        service: { name: "General Consultation" },
        appointmentDate: "2026-07-15T00:00:00.000Z",
        doctor: { firstName: "Alex", lastName: "Smith" }
      }
    ]
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const modalFooter = (
    <button 
      onClick={onClose} 
      className="px-6 py-2.5 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors font-semibold border-none cursor-pointer"
    >
      Close Profile
    </button>
  );

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Patient Details"
      footer={modalFooter}
    >
      {!patient ? (
        <div className="flex flex-col justify-center items-center py-12">
          <MdPersonOutline size={48} className="text-gray-400" />
          <p className="text-lg mt-4 m-0 text-gray-500">Patient not found</p>
        </div>
      ) : (
        <>
          <div className="flex flex-col items-center mb-8">
            <div className="rounded-full p-4 mb-3 flex justify-center items-center bg-blue-500/10 border border-blue-100">
              <MdPerson size={48} className="text-blue-500" />
            </div>
            <h3 className="text-2xl font-bold m-0 text-center text-gray-800">
              {patient.firstName} {patient.lastName}
            </h3>
          </div>

          <div className="mb-8 p-5 rounded-xl bg-gray-50 border border-gray-100">
            <h4 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-4 m-0">Contact Details</h4>
            
            <div className="flex flex-col gap-4">
              <div className="flex items-center">
                <div className="bg-white p-2 rounded shadow-sm shrink-0">
                  <MdPhone size={18} className="text-gray-500" />
                </div>
                <span className="text-base font-medium ml-3 flex-1 text-gray-700">{patient.phoneNumber}</span>
              </div>
              <div className="flex items-center">
                <div className="bg-white p-2 rounded shadow-sm shrink-0">
                  <MdPersonOutline size={18} className="text-gray-500" />
                </div>
                <span className="text-base font-medium ml-3 flex-1 text-gray-700">CNP: {patient.cnp}</span>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center mb-4">
              <MdHistory size={24} className="text-gray-700" />
              <h4 className="text-lg font-bold text-gray-800 ml-2 m-0">Clinic History</h4>
            </div>
            
            {patient.history && patient.history.length > 0 ? (
              <div className="space-y-3">
                {patient.history.map((record) => (
                  <div key={record.id} className="flex items-start p-4 border border-gray-200 rounded-xl bg-white hover:border-blue-300 transition-colors">
                    <div className="shrink-0 mr-4 mt-1">
                      <MdCheckCircle size={24} className="text-green-500" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h5 className="text-base font-bold text-gray-800 m-0">{record.service?.name}</h5>
                        <span className="text-sm text-gray-500 flex items-center gap-1">
                          <MdCalendarToday size={14} />
                          {formatDate(record.appointmentDate)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 m-0 mt-1">
                        Seen by: <span className="font-medium">Dr. {record.doctor?.lastName}</span>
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
    </BaseModal>
  );
};

export default PatientDetailsModal;