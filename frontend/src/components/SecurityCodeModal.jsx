import React, { useState, useEffect } from 'react';
import { MdMail } from 'react-icons/md';

export default function SecurityCodeModal({ 
  isVisible, 
  onClose, 
  onVerify, 
  targetEmail 
}) {
  const [enteredCode, setEnteredCode] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [cooldown, setCooldown] = useState(30);

  // Countdown clock loop
  useEffect(() => {
    if (!isVisible) return;
    setCooldown(30); // reset when opened
    const interval = setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [isVisible]);

  // Escape key handler
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') handleCancel();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isVisible]);

  if (!isVisible) return null;

  const handleCancel = () => {
    setEnteredCode('');
    setError('');
    if (onClose) onClose();
  };

  const handleVerify = async () => {
    if (!/^\d{6}$/.test(enteredCode)) {
      setError('Please enter a valid 6-digit code');
      return;
    }

    setError('');
    setIsLoading(true);

    try {
      if (onVerify) {
          await onVerify(enteredCode);
      }
      setEnteredCode('');
    } catch (err) {
      setError(err.message || 'Invalid validation token.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black/60 px-6 z-50 backdrop-blur-xs">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl border border-gray-100">
        <div className="flex flex-col items-center mb-6">
          <div className="bg-blue-100 rounded-full p-3 mb-3">
            <MdMail size={30} color="#3B82F6" />
          </div>
          <h2 className="text-xl font-bold text-gray-800 text-center m-0">Verify Your Email</h2>
          <p className="text-gray-600 text-center mt-2 m-0 text-sm">
            Enter the 6-digit code sent to <span className="font-semibold text-gray-800">{targetEmail || 'your email'}</span>
          </p>
        </div>

        <input
          autoFocus
          type="text"
          inputMode="numeric"
          placeholder="000000"
          value={enteredCode}
          onChange={(e) => setEnteredCode(e.target.value.replace(/\D/g, ''))}
          maxLength={6}
          className="w-full border border-gray-300 rounded-xl px-4 py-4 mb-2 text-center text-2xl font-bold tracking-widest outline-none focus:border-blue-500 transition-colors"
          onPaste={(e) => {
            e.preventDefault();
            const text = e.clipboardData.getData('text').replace(/\D/g, '');
            setEnteredCode(text.slice(0, 6));
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && enteredCode.length === 6 && !isLoading) {
              handleVerify();
            }
          }}
        />
        
        {error && (
          <p className="text-red-500 text-sm mt-1 mb-4 text-center font-medium">
            {error}
          </p>
        )}

        {/* Action Button Set */} 
        <div className="flex space-x-3 mt-4">
          <button
            type="button"
            onClick={handleCancel}
            className="flex-1 bg-gray-100 hover:bg-gray-200 rounded-xl py-3 flex items-center justify-center transition-colors cursor-pointer border-none"
          >
            <span className="text-gray-700 font-semibold">Cancel</span>
          </button>

          <button
            type="button"
            onClick={handleVerify}
            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 rounded-xl py-3 flex items-center justify-center transition-colors cursor-pointer border-none"
            disabled={enteredCode.length !== 6 || isLoading}
          >
            <span className="text-white font-semibold">
              {isLoading ? 'Verifying...' : 'Verify'}
            </span>
          </button>
        </div>
        
        {/* Resend Cooldown Controls */}
        <div className="mt-5 text-center">
          {cooldown > 0 ? (
            <p className="text-gray-500 text-sm m-0">
              Didn't receive it? Resend available in <span className="font-medium text-gray-700">{cooldown}s</span>
            </p>
          ) : (
            <button
              type="button"
              className="text-blue-600 font-medium hover:underline border-none bg-transparent cursor-pointer"
              onClick={() => setCooldown(30)}
            >
              Resend Code
            </button>
          )}
        </div>
      </div>
    </div>
  );
}