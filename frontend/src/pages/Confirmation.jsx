import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  MdAssignment, 
  MdEvent, 
  MdPerson, 
  MdPayment, 
  MdLocationOn,
  MdCheck
} from 'react-icons/md';

const Confirmation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isConfirming, setIsConfirming] = useState(false);

  // Fallback dummy data so the page renders if accessed directly during development
  const summaryData = location.state?.summaryData || {
    appointment: {
      serviceType: 'Specialist Consultation',
      date: '2026-06-15',
      time: '10:00 - 10:45',
      doctorName: 'Dr. Sarah Johnson',
      clinicAddress: '123 Medical Plaza, Suite 200, New York',
    },
    patient: {
      name: 'John Doe',
      patientID: 'PAT-12345',
      phone: '+1 (555) 987-6543',
      email: 'john.doe@example.com'
    },
    payment: {
      method: 'Card', // 'Card', 'At the Clinic', 'Insurance'
      total: '200 RON',
      status: 'Pending'
    }
  };

  const handleConfirm = async () => {
    setIsConfirming(true);

    try {
      // Simulate API call to finalize booking and send the email
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      window.alert('Success: Appointment booked and confirmation email sent!');
      
      // Redirect to the home page
      navigate('/'); 
    } catch (error) {
      console.error('Error confirming appointment:', error);
      window.alert('There was an error confirming your appointment. Please try again.');
    } finally {
      setIsConfirming(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      <div className="flex-1 px-4 pt-10 overflow-y-auto pb-24 max-w-2xl mx-auto w-full">
        
        {/* Review Header */}
        <div className="flex flex-col items-center mb-8 text-center">
          <MdAssignment size={64} className="text-blue-500 mb-3" />
          <h1 className="text-3xl font-bold mt-2 m-0 text-gray-800">Review Details</h1>
          <p className="text-base mt-2 m-0 text-gray-500 max-w-md">
            Please check that all your information is correct. Once you confirm, we will send an email with your appointment details.
          </p>
        </div>

        {/* Details Container */}
        <div className="flex flex-col gap-4 mb-8">
          
          {/* 1. Appointment Details Card */}
          <div className="bg-white rounded-lg shadow-sm p-5 border border-gray-200">
            <div className="flex items-center gap-2 mb-4 border-b border-gray-100 pb-3">
              <MdEvent size={22} className="text-blue-500" />
              <h2 className="text-lg font-semibold text-gray-800 m-0">Appointment</h2>
            </div>
            
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Service</span>
                <span className="text-sm font-medium text-gray-800 text-right">{summaryData.appointment.serviceType}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Date & Time</span>
                <span className="text-sm font-medium text-gray-800 text-right">
                  {summaryData.appointment.date} | {summaryData.appointment.time}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Doctor</span>
                <span className="text-sm font-medium text-gray-800 text-right">{summaryData.appointment.doctorName}</span>
              </div>
              <div className="mt-2 bg-gray-50 p-3 rounded-md flex items-start gap-2 border border-gray-100">
                <MdLocationOn size={18} className="text-gray-400 mt-[2px] shrink-0" />
                <span className="text-sm text-gray-600">{summaryData.appointment.clinicAddress}</span>
              </div>
            </div>
          </div>

          {/* 2. Personal Information Card */}
          <div className="bg-white rounded-lg shadow-sm p-5 border border-gray-200">
            <div className="flex items-center gap-2 mb-4 border-b border-gray-100 pb-3">
              <MdPerson size={22} className="text-blue-500" />
              <h2 className="text-lg font-semibold text-gray-800 m-0">Patient Information</h2>
            </div>
            
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Name</span>
                <span className="text-sm font-medium text-gray-800 text-right">{summaryData.patient.name}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Phone</span>
                <span className="text-sm font-medium text-gray-800 text-right">{summaryData.patient.phone}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Email</span>
                <span className="text-sm font-medium text-gray-800 text-right ml-4 break-all">
                  {summaryData.patient.email}
                </span>
              </div>
            </div>
          </div>

          {/* 3. Payment Method Card */}
          <div className="bg-white rounded-lg shadow-sm p-5 border border-gray-200">
            <div className="flex items-center gap-2 mb-4 border-b border-gray-100 pb-3">
              <MdPayment size={22} className="text-blue-500" />
              <h2 className="text-lg font-semibold text-gray-800 m-0">Payment Summary</h2>
            </div>
            
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Method</span>
                <span className="text-sm font-medium text-gray-800 text-right">{summaryData.payment.method}</span>
              </div>
              <div className="flex justify-between items-center mt-2 pt-3 border-t border-gray-100">
                <span className="text-base font-semibold text-gray-800">Total to pay</span>
                <span className="text-lg font-bold text-blue-600 text-right">{summaryData.payment.total}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Action Buttons */}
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
                Sending Email & Confirming...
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
            Go Back & Edit
          </button>
        </div>

      </div>
    </div>
  );
};

export default Confirmation;