import React, { useState, useEffect } from 'react';
import { MdCheckCircle, MdRadioButtonUnchecked } from 'react-icons/md';
// Import the shared input component
import { Field } from './ui/FormUI';

export default function ValidEmailPass({ 
  email, 
  onEmailChange, 
  password, 
  onPasswordChange, 
  confirmPassword, 
  onConfirmPasswordChange,
  showPasswordFields = true,
  onValidationChange 
}) {
  // Evaluation errors
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  
  const [emailValid, setEmailValid] = useState(false);
  const [passwordValid, setPasswordValid] = useState(false);
  const [confirmPasswordValid, setConfirmPasswordValid] = useState(false);

  // Password structural validation
  const evaluatePasswordRules = (pass) => {
    return pass.length >= 8 && /[A-Z]/.test(pass) && /\d/.test(pass);
  };

  const handleEmailInput = (text) => {
    const isValid = text.includes('@') && text.includes('.');
    setEmailValid(isValid);
    setEmailError(text && !isValid ? 'Please enter a valid email address' : '');
    if (onEmailChange) onEmailChange(text);
  };

  const handlePasswordInput = (text) => {
    const isValid = evaluatePasswordRules(text);
    setPasswordValid(isValid);
    setPasswordError(text && !isValid ? 'Password does not meet all requirements' : '');
    if (onPasswordChange) onPasswordChange(text);

    if (confirmPassword !== undefined) {
      const matches = confirmPassword === text;
      setConfirmPasswordValid(matches && text.length > 0);
      setConfirmPasswordError(confirmPassword && !matches ? 'Passwords do not match' : '');
    }
  };

  const handleConfirmPasswordInput = (text) => {
    const matches = text === password;
    setConfirmPasswordValid(matches && text.length > 0);
    setConfirmPasswordError(text && !matches ? 'Passwords do not match' : '');
    if (onConfirmPasswordChange) onConfirmPasswordChange(text);
  };

  // Broadcast overall state back up to form controllers
  useEffect(() => {
    if (onValidationChange) {
      const formFormatedStatus = showPasswordFields 
        ? (emailValid && passwordValid && confirmPasswordValid)
        : emailValid;
      onValidationChange(formFormatedStatus);
    }
  }, [emailValid, passwordValid, confirmPasswordValid, showPasswordFields]);

  // Base input styles to preserve layout while injecting validation border rules
  const baseInputClass = "w-full border rounded-xl p-3 text-base outline-none focus:border-blue-500 bg-white text-gray-800 transition-colors";

  return (
    <div className="w-full">
      {/* Email Input */}
      <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-100">
        <Field
          label="Email Address"
          type="email"
          placeholder="user@example.com"
          value={email}
          onChangeText={handleEmailInput}
          className={`${baseInputClass} ${
            emailError ? 'border-red-300 bg-red-50/10' : emailValid ? 'border-green-400' : 'border-gray-300'
          }`}
        />
        {emailError && <p className="text-red-500 text-sm mt-1 m-0">{emailError}</p>}
      </div>

      {/* Password Inputs */}
      {showPasswordFields && (
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-100">
          
          {/* Password Input */}
          <div className="mb-4">
            <Field
              label="Password"
              type="password"
              placeholder="Enter a secure password"
              value={password || ''}
              onChangeText={handlePasswordInput}
              className={`${baseInputClass} ${
                passwordError ? 'border-red-300' : passwordValid ? 'border-green-400' : 'border-gray-300'
              }`}
            />
          </div>

          {/* Confirm Password Input */}
          <div className="mb-4">
            <Field
              label="Confirm Password"
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword || ''}
              onChangeText={handleConfirmPasswordInput}
              className={`${baseInputClass} ${
                confirmPasswordError ? 'border-red-300' : confirmPasswordValid ? 'border-green-400' : 'border-gray-300'
              }`}
            />
            {confirmPasswordError && <p className="text-red-500 text-sm mt-1 m-0">{confirmPasswordError}</p>}
          </div>

          {/* Dynamic Requirements Layout */}
          <div className="bg-blue-50 rounded-xl p-4 mt-2">
            <p className="text-blue-800 text-sm font-semibold mb-2 m-0">Password Requirements:</p>
            
            <div className="flex items-center mb-1">
              {(password || '').length >= 8 ? 
                <MdCheckCircle size={14} color="#22C55E" /> : 
                <MdRadioButtonUnchecked size={14} color="#9CA3AF" />
              }
              <span className={`text-xs ml-2 ${(password || '').length >= 8 ? 'text-green-600 font-medium' : 'text-blue-700'}`}>
                At least 8 characters
              </span>
            </div>

            <div className="flex items-center mb-1">
              {/[A-Z]/.test(password || '') ? 
                <MdCheckCircle size={14} color="#22C55E" /> : 
                <MdRadioButtonUnchecked size={14} color="#9CA3AF" />
              }
              <span className={`text-xs ml-2 ${/[A-Z]/.test(password || '') ? 'text-green-600 font-medium' : 'text-blue-700'}`}>
                At least 1 capital letter
              </span>
            </div>

            <div className="flex items-center">
              {/\d/.test(password || '') ? 
                <MdCheckCircle size={14} color="#22C55E" /> : 
                <MdRadioButtonUnchecked size={14} color="#9CA3AF" />
              }
              <span className={`text-xs ml-2 ${/\d/.test(password || '') ? 'text-green-600 font-medium' : 'text-blue-700'}`}>
                At least 1 number
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}