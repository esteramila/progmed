import React from 'react';

const AppointmentForm = ({ formData, setFormData }) => {
  
  // Static datasets to decouple the system from external resource hooks
  const mockDoctors = [
    { id: 'd1', name: 'Dr. Jane Doe', doctorType: 'General Practitioner', address: 'Strada Medicală nr. 24, Sibiu' },
    { id: 'd2', name: 'Dr. Smith', doctorType: 'Cardiologist', address: 'Bulevardul Victoriei nr. 10, Sibiu' }
  ];

  const mockPatients = [
    { id: 'p123', name: 'John Doe' },
    { id: 'p456', name: 'Alice Ardelean' }
  ];

  const mockServiceTypes = [
    { id: 's1', name: 'General Consultation', duration: 30 },
    { id: 's2', name: 'Specialist Consultation', duration: 45 },
    { id: 's3', name: 'Diagnostic Review Assessment', duration: 60 }
  ];

  const mockAvailableIntervals = [
    { start: '09:00', end: '09:30' },
    { start: '09:30', end: '10:00' },
    { start: '10:00', end: '10:30' },
    { start: '11:00', end: '11:30' },
    { start: '14:00', end: '14:45' }
  ];

  const handleDoctorChange = (e) => {
    const selectedId = e.target.value;
    const doc = mockDoctors.find(d => d.id === selectedId);
    setFormData(prev => ({ 
      ...prev, 
      doctorId: selectedId,
      doctorName: doc ? doc.name : '',
      clinicAddress: doc ? doc.address : ''
    }));
  };

  const handlePatientChange = (e) => {
    const selectedId = e.target.value;
    const patient = mockPatients.find(p => p.id === selectedId);
    setFormData(prev => ({
      ...prev,
      patientID: selectedId,
      patientName: patient ? patient.name : ''
    }));
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Doctor Dropdown Interface Segment */}
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-800">Doctor</label>
        <select
          className="w-full border rounded-lg p-3 outline-none focus:border-blue-500 cursor-pointer bg-gray-50 text-gray-800 border-gray-200"
          value={formData.doctorId}
          onChange={handleDoctorChange}
        >
          <option value="">Select a practitioner...</option>
          {mockDoctors.map(doc => (
            <option key={doc.id} value={doc.id}>
              {doc.name} – {doc.doctorType}
            </option>
          ))}
        </select>
      </div>

      {/* Patient Profile Selection Deck */}
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-800">Patient</label>
        <select
          className="w-full border rounded-lg p-3 outline-none focus:border-blue-500 cursor-pointer bg-gray-50 text-gray-800 border-gray-200"
          value={formData.patientID}
          onChange={handlePatientChange}
        >
          <option value="">Select a records field item...</option>
          {mockPatients.map(pat => (
            <option key={pat.id} value={pat.id}>
              {pat.name} ({pat.id})
            </option>
          ))}
        </select>
      </div>

      {/* Calendar Date Allocation Parameter */}
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-800">Date</label>
        <input 
          type="date"
          className="w-full border rounded-lg p-3 outline-none focus:border-blue-500 cursor-pointer bg-gray-50 text-gray-800 border-gray-200"
          value={formData.appointmentDate}
          onChange={(e) => setFormData(prev => ({ ...prev, appointmentDate: e.target.value }))}
        />
      </div>

      {/* Specialty Services Type Match Component */}
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-800">Service Type</label>
        <select
          className="w-full border rounded-lg p-3 outline-none focus:border-blue-500 cursor-pointer bg-gray-50 text-gray-800 border-gray-200"
          value={formData.serviceType}
          onChange={(e) => setFormData(prev => ({ ...prev, serviceType: e.target.value }))}
        >
          <option value="">Select a treatment block standard...</option>
          {mockServiceTypes.map(st => (
            <option key={st.id} value={st.name}>{st.name} ({st.duration} min)</option>
          ))}
        </select>
      </div>

      {/* Available Visual Grid Allocation Metrics */}
      {formData.serviceType && formData.appointmentDate && (
        <div className="mb-2 mt-2">
          <p className="text-sm font-medium mb-1 m-0 text-gray-800">Available Time Slots</p>
          <p className="text-xs mb-3 m-0 text-gray-500">
            {formData.serviceType} – Structural Segment Allocation Windows
          </p>

          <div className="flex flex-wrap gap-2">
            {mockAvailableIntervals.map(({ start, end }) => {
              const activeFocusToken = start === formData.startTime && end === formData.endTime;
              return (
                <button
                  type="button"
                  key={start}
                  onClick={() => setFormData(prev => ({ ...prev, startTime: start, endTime: end }))}
                  className={`px-3 py-2 rounded-lg border text-sm cursor-pointer transition-colors ${
                    activeFocusToken 
                      ? 'bg-blue-500 border-blue-500 text-white' 
                      : 'bg-gray-50 border-gray-200 text-gray-800 hover:bg-gray-100'
                  }`}
                >
                  {start} – {end}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentForm;