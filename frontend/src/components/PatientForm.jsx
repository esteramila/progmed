import React from 'react';
import { MdCameraAlt } from 'react-icons/md';
import ValidEmailPass from '../components/ValidEmailPass';
// Import your centralized UI components
import { Field, SelectField, PhoneField } from './ui/FormUI';

const PatientForm = ({
  formData,
  onChange,
  imageInputRef,
  onImageUpload,
  email,
  onEmailChange,
  password,
  onPasswordChange,
  confirmPassword,
  onConfirmPasswordChange,
  showAuthFields = true
}) => {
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

      {/* Split Structural Name Inputs */}
      <div className="grid grid-cols-2 gap-4">
        <Field
          label="First Name"
          value={formData.firstName || ''}
          onChangeText={(val) => onChange('firstName', val)}
          placeholder="John"
        />
        <Field
          label="Last Name"
          value={formData.lastName || ''}
          onChangeText={(val) => onChange('lastName', val)}
          placeholder="Doe"
        />
      </div>

      {/* Conditional Authentication Credentials Segment */}
      {showAuthFields && (
        <ValidEmailPass 
          email={email}
          onEmailChange={onEmailChange}
          password={password}
          onPasswordChange={onPasswordChange}
          confirmPassword={confirmPassword}
          onConfirmPasswordChange={onConfirmPasswordChange}
        />
      )}

      {/* Standardized Phone Number Interface */}
      <PhoneField 
        value={formData.phoneNumber} 
        onChangeText={(val) => onChange('phoneNumber', val)} 
      />

      {/* DOB & Uppercase Gender Enums */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <Field
          label="Date of Birth"
          type="date"
          value={formData.birthDate ? formData.birthDate.substring(0, 10) : ''}
          onChangeText={(val) => onChange('birthDate', val)}
        />
        
        <SelectField
          label="Gender"
          value={formData.gender || ''}
          onChange={(e) => onChange('gender', e.target.value)}
          options={[
            { value: 'MALE', label: 'Male' },
            { value: 'FEMALE', label: 'Female' },
            { value: 'OTHER', label: 'Other' }
          ]}
        />
      </div>

      {/* City Option Grid Mapping */}
      <SelectField
        label="City"
        value={formData.city || ''}
        onChange={(e) => onChange('city', e.target.value)}
        placeholder="Select your city"
        options={[
          { value: 'Bucharest', label: 'Bucharest' },
          { value: 'Cluj-Napoca', label: 'Cluj-Napoca' },
          { value: 'Timișoara', label: 'Timișoara' },
          { value: 'Sibiu', label: 'Sibiu' }
        ]}
      />

      {/* National Identity Code Field (CNP) */}
      <Field
        label="Identity Card Number (CNP)"
        value={formData.cnp || ''}
        onChangeText={(val) => onChange('cnp', val)}
        placeholder="1950412123456"
      />
    </div>
  );
};

export default PatientForm;