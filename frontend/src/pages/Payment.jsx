import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  MdArrowBack, 
  MdPayment, 
  MdCreditCard, 
  MdStorefront, 
  MdHealthAndSafety,
  MdCheckCircle
} from 'react-icons/md';

const Payment = () => {
  const navigate = useNavigate();

  // Dummy user data (to be replaced with your DB fetch later)
  const dummyUser = {
    name: "John Doe",
    patientId: "PAT-12345"
  };

  const [paymentMethod, setPaymentMethod] = useState(''); // 'card', 'clinic', 'insurance'
  const [isProcessing, setIsProcessing] = useState(false);

  const handleConfirmPaymentMethod = async () => {
    if (!paymentMethod) {
      window.alert('Please select a payment method.');
      return;
    }

    setIsProcessing(true);

    try {
      // Simulate API call to save payment preference to the database
      await new Promise(resolve => setTimeout(resolve, 1500));
      window.alert(`Success: Payment method (${paymentMethod}) saved for ${dummyUser.name}!`);
      
      // Redirect back to wherever they came from (e.g., profile or settings)
      navigate(-1); 
    } catch (err) {
      console.error('Payment error:', err);
      window.alert('Error saving payment method. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      <div className="flex-1 px-4 pt-6 overflow-y-auto pb-24 max-w-2xl mx-auto w-full">

        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <MdPayment size={50} className="text-blue-500" />
          <h1 className="text-3xl font-bold mt-2 m-0 text-gray-800">Payment Methods</h1>
          <p className="text-base mt-1 m-0 text-gray-500">Select your preferred way to pay</p>
        </div>

        {/* Payment Methods List */}
        <div className="flex flex-col gap-3 mb-8">
          <label className="block text-sm font-medium mb-1 text-gray-800">
            Available Options for {dummyUser.name}
          </label>

          {/* At the Clinic Option */}
          <button
            onClick={() => setPaymentMethod('clinic')}
            className={`flex items-center p-4 rounded-lg border-2 text-left cursor-pointer transition-all ${
              paymentMethod === 'clinic' 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <MdStorefront size={28} className={paymentMethod === 'clinic' ? 'text-blue-500' : 'text-gray-400'} />
            <div className="ml-4 flex-1">
              <p className={`font-semibold m-0 ${paymentMethod === 'clinic' ? 'text-blue-700' : 'text-gray-800'}`}>Pay at the Clinic</p>
              <p className="text-sm text-gray-500 m-0">Cash or card at the front desk</p>
            </div>
            {paymentMethod === 'clinic' && <MdCheckCircle size={24} className="text-blue-500" />}
          </button>

          {/* Insurance Option */}
          <button
            onClick={() => setPaymentMethod('insurance')}
            className={`flex items-center p-4 rounded-lg border-2 text-left cursor-pointer transition-all ${
              paymentMethod === 'insurance' 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <MdHealthAndSafety size={28} className={paymentMethod === 'insurance' ? 'text-blue-500' : 'text-gray-400'} />
            <div className="ml-4 flex-1">
              <p className={`font-semibold m-0 ${paymentMethod === 'insurance' ? 'text-blue-700' : 'text-gray-800'}`}>Insurance</p>
              <p className="text-sm text-gray-500 m-0">Requires valid medical referral (bilet de trimitere) that will be checked with the doctor at the time of the appointment</p>
            </div>
            {paymentMethod === 'insurance' && <MdCheckCircle size={24} className="text-blue-500" />}
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            className="border px-4 py-3 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors bg-white border-gray-200 text-gray-800 font-medium"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
          <button
            className={`px-6 py-3 rounded-lg text-white font-medium cursor-pointer transition-colors border-none disabled:opacity-50 disabled:cursor-not-allowed ${
              (isProcessing || !paymentMethod) ? 'bg-gray-500' : 'bg-blue-500 hover:bg-blue-600'
            }`}
            onClick={handleConfirmPaymentMethod}
            disabled={isProcessing || !paymentMethod}
          >
            {isProcessing ? 'Saving...' : 'Save Payment Method'}
          </button>
        </div>

      </div>
    </div>
  );
};

export default Payment;