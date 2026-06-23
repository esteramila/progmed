import React, { useState } from 'react';
import { MdCameraAlt, MdEmail, MdLock, MdCheckCircle } from 'react-icons/md';

import ValidEmailPass from '../components/ValidEmailPass';

export const Field = ({
  label,
  value,
  onChangeText,
  placeholder,
  multiline,
  numberOfLines,
  ...rest
}) => {
  return (
    <div className="mb-4">
      <label className="block mb-1 font-medium text-gray-800">{label}</label>
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChangeText(e.target.value)}
          placeholder={placeholder}
          rows={numberOfLines || 4}
          className="w-full border rounded-xl p-3 text-base outline-none focus:border-blue-500 resize-y bg-white border-gray-300 text-gray-800"
          {...rest}
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChangeText(e.target.value)}
          placeholder={placeholder}
          className="w-full border rounded-xl p-3 text-base outline-none focus:border-blue-500 bg-white border-gray-300 text-gray-800"
          {...rest}
        />
      )}
    </div>
  );
};

export const SectionHeader = ({ title, icon: Icon }) => {
  return (
    <div className="flex items-center mb-4 mt-6">
      <div className="rounded-full p-2 mr-3 flex items-center justify-center bg-blue-500/20">
        <Icon size={20} className="text-blue-500" />
      </div>
      <h2 className="text-xl font-semibold m-0 text-gray-800">{title}</h2>
    </div>
  );
};

const PatientForm = ({
  formData,
  onChange,
  imageInputRef,
  onImageUpload,
  emailError = null,   // passed from stateful wrapper if needed
  emailValid = false,  // passed from stateful wrapper if needed
}) => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <div className="rounded-2xl p-6 mb-6 shadow-sm border bg-white border-gray-200 max-w-md mx-auto">
      
      {/* Profile Picture Upload Container */}
      <div className="flex flex-col items-center mb-6">
        <input 
          type="file" 
          accept="image/*" 
          className="hidden" 
          ref={imageInputRef} 
          onChange={onImageUpload} 
        />
        <button
          type="button"
          onClick={() => imageInputRef.current.click()}
          className="h-28 w-28 rounded-full flex items-center justify-center overflow-hidden border-none cursor-pointer bg-blue-500/20"
        >
          {formData.profileImage ? (
            <img src={formData.profileImage.uri} alt="Profile" className="h-full w-full object-cover" />
          ) : (
            <MdCameraAlt size={32} className="text-blue-500" />
          )}
        </button>
        <span 
          className="text-blue-600 mt-2 text-sm cursor-pointer hover:underline" 
          onClick={() => imageInputRef.current.click()}
        >
          Update Picture
        </span>
      </div>

      {/* Full Name */}
      <Field
        label="Full Name"
        value={formData.name || ''}
        onChangeText={(val) => onChange('name', val)}
        placeholder="John Doe"
      />

      {/* REPLACED: Email and Password Section */}
      <ValidEmailPass 
        email={email}
        onEmailChange={setEmail}
        password={password}
        onPasswordChange={setPassword}
        confirmPassword={confirmPassword}
        onConfirmPasswordChange={setConfirmPassword}
      />

      {/* Phone Number Prefix Section */}
      <div className="mb-4"> 
        <label className="block text-gray-700 mb-1 font-medium">Phone Number</label> 
        <div className="flex border border-gray-300 rounded-xl items-center px-2 bg-white focus-within:border-blue-500 transition-colors"> 
          <div className="flex items-center pr-2 bg-transparent py-3 pl-2 rounded-l-xl select-none"> 
            <span className="text-xl mr-1">🇷🇴</span> 
            <span className="text-base text-gray-700">+40</span> 
          </div> 
          <input 
            type="tel"
            value={formData.phone || ''} 
            onChange={(e) => onChange('phone', e.target.value)} 
            placeholder="721 000 000" 
            className="flex-1 p-3 text-base border-none outline-none bg-transparent text-gray-800" 
          /> 
        </div> 
      </div>

      {/* DOB & Gender */}
      <div className="flex gap-4 mb-4">
        <div className="flex-1">
          <label className="block text-gray-700 mb-1 font-medium">Date of Birth</label>
          <input
            type="date"
            value={formData.dateOfBirth || ''}
            onChange={(e) => onChange('dateOfBirth', e.target.value)}
            className="w-full border rounded-xl p-3 text-base outline-none focus:border-blue-500 bg-white border-gray-300 text-gray-800"
          />
        </div>
        <div className="flex-1">
          <label className="block text-gray-700 mb-1 font-medium">Gender</label>
          <select
            value={formData.gender || ''}
            onChange={(e) => onChange('gender', e.target.value)}
            className="w-full border rounded-xl p-3 text-base outline-none focus:border-blue-500 bg-white border-gray-300 text-gray-800"
          >
            <option value="">Select...</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>
        </div>
      </div>

      {/* City */}
      <div className="mb-4">
        <label className="block text-gray-700 mb-1 font-medium">City where ProgMed has a presence</label>
        <select
          value={formData.location || ''}
          onChange={(e) => onChange('location', e.target.value)}
          className="w-full border rounded-xl p-3 text-base outline-none focus:border-blue-500 bg-white border-gray-300 text-gray-800"
        >
          <option value="">Select your city</option>
          <option value="bucharest">Bucharest</option>
          <option value="cluj">Cluj-Napoca</option>
          <option value="timisoara">Timișoara</option>
          <option value="iasi">Iași</option>
          <option value="constanta">Constanța</option>
          <option value="brasov">Brașov</option>
          <option value="galati">Galați</option>
          <option value="oradea">Oradea</option>
          <option value="sibiu">Sibiu</option>
        </select>
      </div>

      {/* CNP Identity Card */}
      <Field
        label="Identity card number (CNP)"
        value={formData.cnp || ''}
        onChangeText={(val) => onChange('cnp', val)}
        placeholder="1900101080123"
      />
    </div>
  );
};

export default PatientForm;