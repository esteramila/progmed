import React, { useState, useRef } from 'react';
import { 
  MdPerson, MdCameraAlt, MdCheck, MdRemoveCircle, 
  MdAdd, MdPeople, MdWork, MdSave, MdEmail 
} from 'react-icons/md';

import ValidEmailPass from '../components/ValidEmailPass';

// --- Shared Presentation Sub-components ---
export const Field = ({ label, value, onChangeText, placeholder, multiline, numberOfLines, ...rest }) => (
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

export const SectionHeader = ({ title, icon: Icon }) => (
  <div className="flex items-center mb-4 mt-6">
    <div className="rounded-full p-2 mr-3 flex items-center justify-center bg-blue-500/20">
      <Icon size={20} className="text-blue-500" />
    </div>
    <h2 className="text-xl font-semibold m-0 text-gray-800">{title}</h2>
  </div>
);

// --- Main Form Module ---
const DoctorForm = ({ onSubmit, submitButtonText }) => {
  // Personal Data Layout State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [floorRoom, setFloorRoom] = useState('');
  const [bio, setBio] = useState('');
  const [profileImage, setProfileImage] = useState(null);

  // Career / Credentials State
  const [specialty, setSpecialty] = useState('');
  const [subspecialties, setSubspecialties] = useState('');
  const [clinicAddress, setClinicAddress] = useState('');
  const [yearsPractice, setYearsPractice] = useState('');

  // Service Management State (Seeded with a sample row item for UI presentation)
  const [serviceTypes, setLocalServiceTypes] = useState([
    { id: '1', name: 'General Consultation', duration: '30', fee: '150' }
  ]);

  // Visual Availability Configuration Matrix
  const [availability, setAvailability] = useState({
    1: { isEnabled: true, slots: [{ startTime: '09:00', endTime: '17:00' }] },
    2: { isEnabled: true, slots: [{ startTime: '09:00', endTime: '17:00' }] },
    3: { isEnabled: false, slots: [{ startTime: '', endTime: '' }] },
    4: { isEnabled: false, slots: [{ startTime: '', endTime: '' }] },
    5: { isEnabled: false, slots: [{ startTime: '', endTime: '' }] },
    6: { isEnabled: false, slots: [{ startTime: '', endTime: '' }] },
    7: { isEnabled: false, slots: [{ startTime: '', endTime: '' }] },
  });

  const weekdayNames = { 1: 'Monday', 2: 'Tuesday', 3: 'Wednesday', 4: 'Thursday', 5: 'Friday', 6: 'Saturday', 7: 'Sunday' };
  const imageInputRef = useRef(null);

  // --- Local Interactivity Modifiers ---
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) setProfileImage({ uri: URL.createObjectURL(file), file });
  };

  const toggleWeekdayAvailability = (weekday) => {
    setAvailability(prev => ({ 
      ...prev, 
      [weekday]: { ...prev[weekday], isEnabled: !prev[weekday].isEnabled } 
    }));
  };

  const addTimeSlot = (weekday) => {
    if (availability[weekday].slots.length >= 2) return window.alert('Maximum limit of 2 blocks per day reached.');
    setAvailability(prev => ({
      ...prev, 
      [weekday]: { ...prev[weekday], slots: [...prev[weekday].slots, { startTime: '', endTime: '' }] }
    }));
  };

  const updateTimeSlot = (weekday, slotIndex, field, value) => {
    setAvailability(prev => ({
      ...prev, 
      [weekday]: {
        ...prev[weekday],
        slots: prev[weekday].slots.map((slot, idx) => idx === slotIndex ? { ...slot, [field]: value } : slot)
      }
    }));
  };

  const removeTimeSlot = (weekday, slotIndex) => {
    setAvailability(prev => ({
      ...prev, 
      [weekday]: { ...prev[weekday], slots: prev[weekday].slots.filter((_, idx) => idx !== slotIndex) }
    }));
  };

  const addServiceType = () => {
    setLocalServiceTypes(prev => [...prev, { id: Date.now().toString(), name: '', duration: '30', fee: '' }]);
  };

  const updateServiceType = (id, field, value) => {
    setLocalServiceTypes(prev => prev.map(service => service.id === id ? { ...service, [field]: value } : service));
  };

  const removeServiceType = (id) => {
    if (serviceTypes.length > 1) setLocalServiceTypes(prev => prev.filter(s => s.id !== id));
  };

  const handleStaticSaveTrigger = () => {
    window.alert("Local state verification complete! (Action processed successfully)");
  };

  return (
    <div className="flex-1 px-6 py-8 overflow-y-auto pb-24 max-w-3xl mx-auto w-full bg-gray-50">
      
      {/* Block 1: Personal Profile */}
      <div className="rounded-2xl p-6 mb-6 shadow-sm border bg-white border-gray-200">
        
        <div className="flex flex-col items-center mb-6">
          <input type="file" accept="image/*" className="hidden" ref={imageInputRef} onChange={handleImageUpload} />
          <button type="button" onClick={() => imageInputRef.current.click()} className="h-28 w-28 rounded-full flex items-center justify-center overflow-hidden border-none cursor-pointer bg-blue-500/20">
            {profileImage ? <img src={profileImage.uri} alt="Profile" className="h-full w-full object-cover" /> : <MdCameraAlt size={32} className="text-blue-500" />}
          </button>
          <span className="text-blue-600 mt-2 text-sm cursor-pointer hover:underline" onClick={() => imageInputRef.current.click()}>Add Profile Picture</span>
        </div>

        <Field label="Full Name" value={name} onChangeText={setName} placeholder="Dr. John Smith" />
        
        {/* REPLACED: Email and Password Section */}
        <ValidEmailPass 
          email={email}
          onEmailChange={setEmail}
          password={password}
          onPasswordChange={setPassword}
          confirmPassword={confirmPassword}
          onConfirmPasswordChange={setConfirmPassword}
        />

        <div className="mb-4 mt-4"> 
          <label className="block text-gray-700 mb-1 font-medium">Phone Number</label> 
          <div className="flex border border-gray-300 rounded-xl items-center px-2 bg-white focus-within:border-blue-500 transition-colors"> 
            <div className="flex items-center pr-2 bg-transparent py-3 pl-2 rounded-l-xl select-none"> 
              <span className="text-xl mr-1">🇷🇴</span><span className="text-base text-gray-700">+40</span> 
            </div> 
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="721 000 000" className="flex-1 p-3 text-base border-none outline-none bg-transparent text-gray-800" />
          </div> 
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 mb-1 font-medium">City</label>
          <select value={location} onChange={(e) => setLocation(e.target.value)} className="w-full border rounded-xl p-3 text-base outline-none focus:border-blue-500 bg-white border-gray-300 text-gray-800">
            <option value="">Select your city</option>
            <option value="bucharest">Bucharest</option>
            <option value="cluj">Cluj-Napoca</option>
            <option value="timisoara">Timișoara</option>
            <option value="brasov">Brașov</option>
          </select>
        </div>

        <Field label="Floor, room" value={floorRoom} onChangeText={setFloorRoom} placeholder="e.g., Floor 2, Room 101" />
        <Field label="Bio / About Me" value={bio} onChangeText={setBio} placeholder="Tell patients a little about yourself..." multiline />
      </div>

      {/* Block 2: Work & Medical Credentials */}
      <div className="rounded-2xl p-6 mb-6 shadow-sm border bg-white border-gray-200">
        <SectionHeader title="Career Information" icon={MdWork} />
        <Field label="Medical Specialty" value={specialty} onChangeText={setSpecialty} placeholder="Cardiology, Pediatrics, etc." />
        <Field label="Subspecialties" value={subspecialties} onChangeText={setSubspecialties} placeholder="Interventional Cardiology, etc." />
        <Field label="Clinic / Hospital Address" value={clinicAddress} onChangeText={setClinicAddress} placeholder="Strada Exemplu nr. 10" />
        <Field label="Years of Practice" value={yearsPractice} onChangeText={setYearsPractice} placeholder="e.g. 10" type="number" />
      </div>

      {/* Block 3: Dynamic Service Form Array */}
      <div className="rounded-2xl p-6 mb-6 shadow-sm border bg-white border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold m-0 text-gray-800">Service Types</h3>
          <button type="button" onClick={addServiceType} className="px-3 py-2 rounded-lg flex items-center border-none cursor-pointer hover:bg-blue-600 bg-blue-500 transition-colors">
            <MdAdd size={16} color="white" /><span className="text-white text-sm font-medium ml-1">Add Service</span>
          </button>
        </div>

        {serviceTypes.map((service, index) => (
          <div key={service.id} className="mb-4 border border-gray-200 rounded-xl p-4 bg-gray-50">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-base font-medium text-gray-800 m-0">Service {index + 1}</h4>
              {serviceTypes.length > 1 && (
                <button type="button" onClick={() => removeServiceType(service.id)} className="p-1 bg-transparent border-none cursor-pointer">
                  <MdRemoveCircle size={20} className="text-red-500 hover:text-red-600" />
                </button>
              )}
            </div>
            <div className="mb-3">
              <label className="block text-gray-700 mb-1 font-medium text-sm">Service Name</label>
              <input type="text" value={service.name} onChange={(e) => updateServiceType(service.id, 'name', e.target.value)} placeholder="e.g., General Consultation" className="w-full border border-gray-300 rounded-lg p-3 text-base outline-none focus:border-blue-500 bg-white text-gray-800" />
            </div>
            <div className="flex gap-3">
              <div className="flex-1">
                <label className="block text-gray-700 mb-1 font-medium text-sm">Duration (min)</label>
                <input type="number" value={service.duration} onChange={(e) => updateServiceType(service.id, 'duration', e.target.value)} className="w-full border border-gray-300 rounded-lg p-3 text-base text-center outline-none focus:border-blue-500 bg-white text-gray-800" />
              </div>
              <div className="flex-1">
                <label className="block text-gray-700 mb-1 font-medium text-sm">Fee (RON)</label>
                <input type="number" value={service.fee} onChange={(e) => updateServiceType(service.id, 'fee', e.target.value)} className="w-full border border-gray-300 rounded-lg p-3 text-base text-center outline-none focus:border-blue-500 bg-white text-gray-800" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Primary General Action Handler */}
      <button type="button" onClick={onSubmit || handleStaticSaveTrigger} className="w-full rounded-2xl py-4 flex justify-center items-center mt-2 mb-12 shadow-sm border-none cursor-pointer bg-blue-500 hover:bg-blue-600 transition-colors">
        <MdSave size={20} color="white" />
        <span className="text-white text-base font-semibold ml-2">
          {submitButtonText || 'Save Profile & Services'}
        </span>
      </button>

      {/* Block 4: Hours / Weekday Availability Sub-Module */}
      <div className="rounded-2xl p-6 mb-6 shadow-sm border bg-white border-gray-200">
        <SectionHeader title="Patient Availability Schedule" icon={MdPeople} />
        
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm text-gray-500 m-0">Set your working hours</h3>
          <button type="button" onClick={handleStaticSaveTrigger} className="px-4 py-2 rounded-lg flex items-center border-none cursor-pointer bg-green-600 hover:bg-green-700 transition-colors">
            <MdSave size={16} color="white" className="mr-2" />
            <span className="text-white text-sm font-medium">Save Availability</span>
          </button>
        </div>

        {Object.entries(weekdayNames).map(([weekdayStr, dayName]) => {
          const weekday = parseInt(weekdayStr);
          const dayData = availability[weekday];

          return (
            <div key={weekday} className="mb-4 border border-gray-200 rounded-xl p-4 bg-gray-50">
              <div onClick={() => toggleWeekdayAvailability(weekday)} className="flex items-center justify-between mb-3 cursor-pointer select-none">
                <span className="text-base font-medium text-gray-800">{dayName}</span>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${dayData.isEnabled ? 'border-blue-500 bg-blue-500' : 'border-gray-300 bg-white'}`}>
                  {dayData.isEnabled && <MdCheck size={16} color="white" />}
                </div>
              </div>

              {dayData.isEnabled && (
                <div>
                  {dayData.slots.map((slot, slotIndex) => (
                    <div key={slotIndex} className="flex items-center mb-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-2 shrink-0" />
                      <input type="time" value={slot.startTime} onChange={(e) => updateTimeSlot(weekday, slotIndex, 'startTime', e.target.value)} className="flex-1 border border-gray-300 rounded-lg p-2 mr-2 text-center outline-none focus:border-blue-500 bg-white text-gray-800" />
                      <span className="text-gray-500 mx-2">to</span>
                      <input type="time" value={slot.endTime} onChange={(e) => updateTimeSlot(weekday, slotIndex, 'endTime', e.target.value)} className="flex-1 border border-gray-300 rounded-lg p-2 ml-2 text-center outline-none focus:border-blue-500 bg-white text-gray-800" />
                      {dayData.slots.length > 1 && (
                        <button type="button" onClick={() => removeTimeSlot(weekday, slotIndex)} className="ml-2 p-1 bg-transparent border-none cursor-pointer">
                          <MdRemoveCircle size={20} className="text-red-500 hover:text-red-600" />
                        </button>
                      )}
                    </div>
                  ))}
                  {dayData.slots.length < 2 && (
                    <button type="button" onClick={() => addTimeSlot(weekday)} className="w-full flex items-center justify-center mt-2 py-2 border border-dashed border-blue-400 rounded-lg bg-transparent cursor-pointer hover:bg-blue-50 transition-colors">
                      <MdAdd size={16} className="text-blue-500" /><span className="text-sm ml-1 font-medium text-blue-500">Add Time Slot</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};

export default DoctorForm;