import React from 'react';

// 1. Standard Input & Textarea
export const Field = ({ label, value, onChangeText, placeholder, multiline, numberOfLines, ...rest }) => (
  <div className="mb-4">
    {label && <label className="block mb-1 font-medium text-gray-800 text-sm">{label}</label>}
    {multiline ? (
      <textarea
        value={value}
        onChange={(e) => onChangeText(e.target.value)}
        placeholder={placeholder}
        rows={numberOfLines || 4}
        className="w-full border border-gray-300 rounded-xl p-3 text-base outline-none focus:border-blue-500 bg-white text-gray-800 resize-y transition-colors"
        {...rest}
      />
    ) : (
      <input
        type={rest.type || "text"}
        value={value}
        onChange={(e) => onChangeText(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-gray-300 rounded-xl p-3 text-base outline-none focus:border-blue-500 bg-white text-gray-800 transition-colors"
        {...rest}
      />
    )}
  </div>
);

// 2. Select / Dropdown Menu
export const SelectField = ({ label, value, onChange, options, placeholder, disabled, ...rest }) => (
  <div className="mb-4">
    {label && <label className="block mb-1 font-medium text-gray-800 text-sm">{label}</label>}
    <select
      value={value}
      onChange={onChange}
      disabled={disabled}
      className={`w-full border border-gray-300 rounded-xl p-3 text-base outline-none focus:border-blue-500 bg-white text-gray-800 transition-colors cursor-pointer 
      ${disabled ? 'opacity-60 cursor-not-allowed bg-gray-50' : ''}`}
      {...rest}
    >
      <option value="">{placeholder || "Select an option..."}</option>
      {options.map((opt, index) => (
        <option key={opt.id || index} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  </div>
);

// 3. Phone Number Field (Romanian Format)
export const PhoneField = ({ value, onChangeText }) => (
  <div className="mb-4"> 
    <label className="block text-gray-800 mb-1 font-medium text-sm">Phone Number</label> 
    <div className="flex border border-gray-300 rounded-xl items-center px-2 bg-white focus-within:border-blue-500 transition-colors"> 
      <div className="flex items-center pr-2 bg-transparent py-3 pl-2 rounded-l-xl select-none"> 
        <span className="text-xl mr-1">🇷🇴</span>
        <span className="text-base text-gray-700 font-medium">+40</span> 
      </div> 
      <input 
        type="tel"
        value={(value || '').replace('+40', '')} 
        onChange={(e) => onChangeText(e.target.value)} 
        placeholder="722222222" 
        className="flex-1 p-3 text-base border-none outline-none bg-transparent text-gray-800" 
      /> 
    </div> 
  </div>
);

// 4. Section Header with Icon
export const SectionHeader = ({ title, icon: Icon }) => (
  <div className="flex items-center mb-4 mt-6">
    <div className="rounded-full p-2 mr-3 flex items-center justify-center bg-blue-500/20">
      {Icon && <Icon size={20} className="text-blue-500" />}
    </div>
    <h2 className="text-xl font-semibold m-0 text-gray-800">{title}</h2>
  </div>
);