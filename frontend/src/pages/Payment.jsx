import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  MdPayment, 
  MdStorefront, 
  MdHealthAndSafety,
  MdCheckCircle
} from 'react-icons/md';

const Payment = () => {
  const navigate = useNavigate();
  const location = useLocation(); // Allows us to read state passed from NewAppointment
  
  const [patientData, setPatientData] = useState({ name: 'Patient', id: null });
  // Map to the numerical values you requested (1 for Clinic, 2 for Insurance)
  const [paymentMethodId, setPaymentMethodId] = useState(null); 

  useEffect(() => {
    const cachedProfile = localStorage.getItem('userProfile');
    if (cachedProfile) {
      try {
        const parsed = JSON.parse(cachedProfile);
        setPatientData({
          name: `${parsed.firstName || ''} ${parsed.lastName || ''}`.trim() || 'Patient',
          id: parsed.id
        });
      } catch (e) {
        console.error('Error reading profile cache', e);
      }
    }
  }, []);

  const handleConfirmPaymentMethod = () => {
    if (!paymentMethodId) {
      window.alert('Please select a payment method.');
      return;
    }

    // Grab the payload from the previous screen and pass it forward
    const existingPayload = location.state?.apiPayload || {};

    navigate('/progmed/confirmation', { 
      state: { 
        apiPayload: existingPayload,
        paymentType: paymentMethodId 
      } 
    });
  };

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      <div className="flex-1 px-4 pt-6 overflow-y-auto pb-24 max-w-2xl mx-auto w-full">

        <div className="flex flex-col items-center mb-8">
          <MdPayment size={50} className="text-blue-500" />
          <h1 className="text-3xl font-bold mt-2 m-0 text-gray-800">Payment Methods</h1>
          <p className="text-base mt-1 m-0 text-gray-500">Select your preferred way to pay</p>
        </div>

        <div className="flex flex-col gap-3 mb-8">
          <label className="block text-sm font-medium mb-1 text-gray-800">
            Available Options for: <span className="text-blue-600 font-semibold">{patientData.name}</span> {patientData.id && `(ID: ${patientData.id})`}
          </label>

          <button
            onClick={() => setPaymentMethodId(1)}
            className={`flex items-center p-4 rounded-lg border-2 text-left cursor-pointer transition-all ${
              paymentMethodId === 1 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <MdStorefront size={28} className={paymentMethodId === 1 ? 'text-blue-500' : 'text-gray-400'} />
            <div className="ml-4 flex-1">
              <p className={`font-semibold m-0 ${paymentMethodId === 1 ? 'text-blue-700' : 'text-gray-800'}`}>Pay at the Clinic</p>
              <p className="text-sm text-gray-500 m-0">Cash or card at the front desk</p>
            </div>
            {paymentMethodId === 1 && <MdCheckCircle size={24} className="text-blue-500" />}
          </button>

          <button
            onClick={() => setPaymentMethodId(2)}
            className={`flex items-center p-4 rounded-lg border-2 text-left cursor-pointer transition-all ${
              paymentMethodId === 2 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <MdHealthAndSafety size={28} className={paymentMethodId === 2 ? 'text-blue-500' : 'text-gray-400'} />
            <div className="ml-4 flex-1">
              <p className={`font-semibold m-0 ${paymentMethodId === 2 ? 'text-blue-700' : 'text-gray-800'}`}>Insurance Settlement</p>
              <p className="text-sm text-gray-500 m-0">Requires valid medical referral checked by the doctor.</p>
            </div>
            {paymentMethodId === 2 && <MdCheckCircle size={24} className="text-blue-500" />}
          </button>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            className="border px-4 py-3 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors bg-white border-gray-200 text-gray-800 font-medium"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
          <button
            className={`px-6 py-3 rounded-lg text-white font-medium cursor-pointer transition-colors border-none disabled:opacity-50 disabled:cursor-not-allowed ${
              !paymentMethodId ? 'bg-gray-500' : 'bg-blue-500 hover:bg-blue-600'
            }`}
            onClick={handleConfirmPaymentMethod}
            disabled={!paymentMethodId}
          >
            Set Payment Method
          </button>
        </div>
      </div>
    </div>
  );
};

export default Payment;