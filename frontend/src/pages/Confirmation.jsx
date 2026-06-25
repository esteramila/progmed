import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  MdAssignment, MdEvent, MdPerson, 
  MdPayment, MdLocationOn, MdCheck
} from 'react-icons/md';

const Confirmation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isConfirming, setIsConfirming] = useState(false);

  // The actual payload we built in NewAppointment, passed through Payment
  const apiPayload = location.state?.apiPayload || {};
  const paymentType = location.state?.paymentType;

  // Fallback UI data (Keep this until you pass dynamic display data for the UI)
  const displayData = {
    doctor: { firstName: "Alex", lastName: "Smith", phoneNumber: "+40733333333" },
    patient: { firstName: "John", lastName: "Doe", phoneNumber: "+40722222222", cnp: "1950412123456" },
    service: { name: "General Consultation", duration: 30, price: "150" },
    location: { city: "Bucharest", street: "Victoriei Avenue", buildingNumber: "10A", floor: "2", roomNumber: "201" }
  };

  const formatTime = (isoString) => {
    if (!isoString) return '--:--';
    return new Date(isoString).toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (isoString) => {
    if (!isoString) return 'Date Unspecified';
    return new Date(isoString).toLocaleDateString('ro-RO', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const handleConfirm = async () => {
    setIsConfirming(true);
    try {
      const token = localStorage.getItem('token'); // Grab your auth token
      
      // Execute the real POST request
      const response = await fetch('http://localhost:5003/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify(apiPayload)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to create appointment');
      }

      window.alert('Success: Appointment booked and confirmation email sent!');
      navigate('/progmed'); // Route back home on success
      
    } catch (error) {
      console.error('Error confirming appointment:', error);
      window.alert(`Error: ${error.message}`);
    } finally {
      setIsConfirming(false);
    }
  };

  const { doctor, patient, service, location: loc } = displayData;

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      <div className="flex-1 px-4 pt-10 overflow-y-auto pb-24 max-w-2xl mx-auto w-full">
        
        <div className="flex flex-col items-center mb-8 text-center">
          <MdAssignment size={64} className="text-blue-500 mb-3" />
          <h1 className="text-3xl font-bold mt-2 m-0 text-gray-800">Review Details</h1>
          <p className="text-base mt-2 m-0 text-gray-500 max-w-md">
            Please check that all your medical appointment data matches perfectly before scheduling.
          </p>
        </div>

        <div className="flex flex-col gap-4 mb-8">
          
          {/* Schedule Info */}
          <div className="bg-white rounded-lg shadow-sm p-5 border border-gray-200">
            <div className="flex items-center gap-2 mb-4 border-b border-gray-100 pb-3">
              <MdEvent size={22} className="text-blue-500" />
              <h2 className="text-lg font-semibold text-gray-800 m-0">Appointment Schedule</h2>
            </div>
            
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Date</span>
                <span className="text-sm font-medium text-gray-800 text-right">
                  {formatDate(apiPayload.appointmentDate)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Interval Time</span>
                <span className="text-sm font-medium text-blue-600 text-right">
                  {formatTime(apiPayload.startTime)} - {formatTime(apiPayload.endTime)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Assigned Practitioner</span>
                <span className="text-sm font-medium text-gray-800 text-right">Dr. {doctor?.firstName} {doctor?.lastName}</span>
              </div>
            </div>
          </div>

          {/* Service & Payment Info */}
          <div className="bg-white rounded-lg shadow-sm p-5 border border-gray-200">
            <div className="flex items-center gap-2 mb-4 border-b border-gray-100 pb-3">
              <MdPayment size={22} className="text-blue-500" />
              <h2 className="text-lg font-semibold text-gray-800 m-0">Cost & Payment</h2>
            </div>
            
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Selected Method</span>
                <span className="text-sm font-medium text-gray-800 text-right">
                  {paymentType === 1 ? 'Pay at Clinic' : 'Insurance Settlement'}
                </span>
              </div>
              <div className="flex justify-between items-center mt-2 pt-3 border-t border-gray-100">
                <span className="text-base font-semibold text-gray-800">Total Out-of-Pocket</span>
                <span className="text-xl font-bold text-blue-600 text-right">{service?.price} RON</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={handleConfirm}
            disabled={isConfirming}
            className={`w-full flex items-center justify-center gap-2 text-white font-semibold py-4 px-6 rounded-xl shadow-sm transition-colors border-none cursor-pointer text-lg ${
              isConfirming ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {isConfirming ? (
              <span className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Confirming with Clinic Registry...
              </span>
            ) : (
              <>
                <MdCheck size={24} />
                Confirm Appointment
              </>
            )}
          </button>
          
          <button
            onClick={() => navigate(-1)}
            disabled={isConfirming}
            className="w-full bg-transparent hover:bg-gray-100 text-gray-600 font-medium py-3 px-6 rounded-xl transition-colors border border-transparent cursor-pointer disabled:opacity-50"
          >
            Go Back & Modify
          </button>
        </div>

      </div>
    </div>
  );
};

export default Confirmation;