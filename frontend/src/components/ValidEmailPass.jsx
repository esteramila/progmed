import React, { useState } from 'react';
import { 
  MdEmail, 
  MdCheckCircle, 
  MdLock, 
  MdRadioButtonUnchecked 
} from 'react-icons/md';
 
export default function ValidEmailPass({ 
  email, 
  onEmailChange, 
  password, 
  onPasswordChange, 
  confirmPassword, 
  onConfirmPasswordChange,
  showPasswordFields = true 
}) {
  // Local validation states
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  
  const [emailValid, setEmailValid] = useState(false);
  const [passwordValid, setPasswordValid] = useState(false);
  const [confirmPasswordValid, setConfirmPasswordValid] = useState(false);

  const handleEmailInput = (text) => {
    const isValid = text.includes('@') && text.includes('.');
    setEmailValid(isValid);
    setEmailError(text && !isValid ? 'Please enter a valid email address' : '');
    if (onEmailChange) onEmailChange(text);
  };

  const handlePasswordInput = (text) => {
    const isValid = text.length >= 8;
    setPasswordValid(isValid);
    setPasswordError(text && !isValid ? 'Password must be at least 8 characters' : '');
    if (onPasswordChange) onPasswordChange(text);

    // Re-check confirm password validity if the main password changes
    if (confirmPassword !== undefined) {
      const matches = confirmPassword === text;
      setConfirmPasswordValid(matches && confirmPassword.length > 0);
      setConfirmPasswordError(confirmPassword && !matches ? 'Passwords do not match' : '');
    }
  };

  const handleConfirmPasswordInput = (text) => {
    const matches = text === password;
    setConfirmPasswordValid(matches && text.length > 0);
    setConfirmPasswordError(text && !matches ? 'Passwords do not match' : '');
    if (onConfirmPasswordChange) onConfirmPasswordChange(text);
  };

  return (
    <div className="w-full">
      {/* Email Input */}
      <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
        <div className="mb-2">
          <label className="block text-gray-700 mb-1 font-medium">Email Address</label>
          <div className={`flex items-center border rounded-xl px-4 py-3 ${
              emailError ? 'border-red-300' : emailValid ? 'border-green-400' : 'border-gray-300'
            }`}>
            <MdEmail size={20} color="#6B7280" />
            <input
              type="email"
              placeholder="user@example.com"
              value={email}
              onChange={(e) => handleEmailInput(e.target.value)}
              className="flex-1 ml-3 text-base text-gray-900 outline-none bg-transparent"
            />
            {emailValid && <MdCheckCircle size={20} color="#22C55E" />}
          </div>
          {emailError && <p className="text-red-500 text-sm mt-1 m-0">{emailError}</p>}
        </div>
      </div>

      {/* Password Inputs (Optional render based on prop) */}
      {showPasswordFields && (
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
          {/* Password Input */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-1 font-medium">Password</label>
            <div className={`flex items-center border rounded-xl px-4 py-3 ${
                passwordError ? 'border-red-300' : passwordValid ? 'border-green-400' : 'border-gray-300'
              }`}>
              <MdLock size={20} color="#6B7280" />
              <input
                type="password"
                placeholder="Enter a secure password"
                value={password || ''}
                onChange={(e) => handlePasswordInput(e.target.value)}
                className="flex-1 ml-3 text-base text-gray-900 outline-none bg-transparent"
              />
              {passwordValid && <MdCheckCircle size={20} color="#22C55E" />}
            </div>
            {passwordError && <p className="text-red-500 text-sm mt-1 m-0">{passwordError}</p>}
          </div>

          {/* Confirm Password Input */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-1 font-medium">Confirm Password</label>
            <div className={`flex items-center border rounded-xl px-4 py-3 ${
                confirmPasswordError ? 'border-red-300' : confirmPasswordValid ? 'border-green-400' : 'border-gray-300'
              }`}>
              <MdLock size={20} color="#6B7280" />
              <input
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword || ''}
                onChange={(e) => handleConfirmPasswordInput(e.target.value)}
                className="flex-1 ml-3 text-base text-gray-900 outline-none bg-transparent"
              />
              {confirmPasswordValid && <MdCheckCircle size={20} color="#22C55E" />}
            </div>
            {confirmPasswordError && <p className="text-red-500 text-sm mt-1 m-0">{confirmPasswordError}</p>}
          </div>

          {/* Password Dynamic Requirements Layout */}
          <div className="bg-blue-50 rounded-lg p-3 mt-2">
            <p className="text-blue-800 text-sm font-medium mb-2 m-0">Password Requirements:</p>
            
            <div className="flex items-center mb-1">
              {(password || '').length >= 8 ? 
                <MdCheckCircle size={14} color="#22C55E" /> : 
                <MdRadioButtonUnchecked size={14} color="#9CA3AF" />
              }
              <span className={`text-xs ml-2 ${(password || '').length >= 8 ? 'text-green-600' : 'text-blue-700'}`}>
                At least 8 characters
              </span>
            </div>

            <div className="flex items-center mb-1">
              {/[A-Z]/.test(password || '') ? 
                <MdCheckCircle size={14} color="#22C55E" /> : 
                <MdRadioButtonUnchecked size={14} color="#9CA3AF" />
              }
              <span className={`text-xs ml-2 ${/[A-Z]/.test(password || '') ? 'text-green-600' : 'text-blue-700'}`}>
                At least 1 capital letter
              </span>
            </div>

            <div className="flex items-center">
              {/\d/.test(password || '') ? 
                <MdCheckCircle size={14} color="#22C55E" /> : 
                <MdRadioButtonUnchecked size={14} color="#9CA3AF" />
              }
              <span className={`text-xs ml-2 ${/\d/.test(password || '') ? 'text-green-600' : 'text-blue-700'}`}>
                At least 1 number
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}