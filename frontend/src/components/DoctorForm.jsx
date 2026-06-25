import React, { useState, useRef, useEffect } from 'react';
import { MdCameraAlt, MdRemoveCircle, MdAdd, MdWork, MdSave } from 'react-icons/md';
// Import your centralized UI components
import { Field, SectionHeader, SelectField, PhoneField } from './ui/FormUI';

const DoctorForm = ({ initialData, onSubmit, submitButtonText }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [bio, setBio] = useState('');
  const [practiceYears, setPracticeYears] = useState('');
  
  const [city, setCity] = useState('');
  const [street, setStreet] = useState('');
  const [buildingNumber, setBuildingNumber] = useState('');
  const [floor, setFloor] = useState('');
  const [roomNumber, setRoomNumber] = useState('');

  const [services, setServices] = useState([
    { id: Date.now(), name: 'General Consultation', duration: 30, price: '150' }
  ]);

  const [profileImage, setProfileImage] = useState(null);
  const imageInputRef = useRef(null);

  useEffect(() => {
    if (initialData) {
      setFirstName(initialData.firstName || '');
      setLastName(initialData.lastName || '');
      setPhoneNumber(initialData.phoneNumber || '');
      setBio(initialData.bio || '');
      setPracticeYears(initialData.practiceYears || '');
      
      if (initialData.location) {
        setCity(initialData.location.city || '');
        setStreet(initialData.location.street || '');
        setBuildingNumber(initialData.location.buildingNumber || '');
        setFloor(initialData.location.floor || '');
        setRoomNumber(initialData.location.roomNumber || '');
      }
      if (initialData.services && initialData.services.length > 0) {
        setServices(initialData.services);
      }
      if (initialData.user) {
        setEmail(initialData.user.email || '');
      }
    }
  }, [initialData]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) setProfileImage({ uri: URL.createObjectURL(file), file });
  };

  const addServiceType = () => {
    setServices(prev => [...prev, { id: Date.now(), name: '', duration: 30, price: '' }]);
  };

  const updateServiceType = (id, field, value) => {
    setServices(prev => prev.map(srv => srv.id === id ? { ...srv, [field]: value } : srv));
  };

  const removeServiceType = (id) => {
    if (services.length > 1) setServices(prev => prev.filter(s => s.id !== id));
  };

  const handleSubmitAssembly = (e) => {
    if (e && e.preventDefault) e.preventDefault();

    const compiledPayload = {
      firstName,
      lastName,
      phoneNumber: phoneNumber.startsWith('+40') ? phoneNumber : `+40${phoneNumber}`,
      bio,
      practiceYears: Number(practiceYears),
      email,
      ...(password && { password }),
      location: { city, street, buildingNumber, floor, roomNumber },
      services: services.map(({ name, duration, price }) => ({
        name,
        duration: Number(duration),
        price: String(price)
      }))
    };

    onSubmit(compiledPayload);
  };

  return (
    <form onSubmit={handleSubmitAssembly} className="flex-1 px-4 py-6 overflow-y-auto pb-24 max-w-3xl mx-auto w-full bg-gray-50">
      
      {/* Identity Block */}
      <div className="rounded-2xl p-6 mb-6 shadow-sm border bg-white border-gray-200">
        <div className="flex flex-col items-center mb-6">
          <input type="file" accept="image/*" className="hidden" ref={imageInputRef} onChange={handleImageUpload} />
          <button type="button" onClick={() => imageInputRef.current.click()} className="h-28 w-28 rounded-full flex items-center justify-center overflow-hidden border-none cursor-pointer bg-blue-500/20 focus:outline-none">
            {profileImage ? <img src={profileImage.uri} alt="Profile" className="h-full w-full object-cover" /> : <MdCameraAlt size={32} className="text-blue-500" />}
          </button>
          <span className="text-blue-600 mt-2 text-sm cursor-pointer hover:underline" onClick={() => imageInputRef.current.click()}>Add Profile Picture</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="First Name" value={firstName} onChangeText={setFirstName} placeholder="Alex" required />
          <Field label="Last Name" value={lastName} onChangeText={setLastName} placeholder="Smith" required />
        </div>

        {!initialData && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            <Field label="Email Address" value={email} onChangeText={setEmail} placeholder="doctor.smith@example.com" type="email" required />
            <Field label="Password" value={password} onChangeText={setPassword} placeholder="••••••••" type="password" required />
          </div>
        )}

        <PhoneField value={phoneNumber} onChangeText={setPhoneNumber} />

        <Field label="Bio / Professional Summary" value={bio} onChangeText={setBio} placeholder="Specialist in General Cardiology with over 10 years of experience..." multiline />
        <Field label="Years of Practice" value={practiceYears} onChangeText={setPracticeYears} placeholder="10" type="number" required />
      </div>

      {/* Address & Clinic Structure Block */}
      <div className="rounded-2xl p-6 mb-6 shadow-sm border bg-white border-gray-200">
        <SectionHeader title="Location Information" icon={MdWork} />
        
        <SelectField
          label="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Select your city"
          required
          options={[
            { value: 'Bucharest', label: 'Bucharest' },
            { value: 'Sibiu', label: 'Sibiu' },
            { value: 'Cluj-Napoca', label: 'Cluj-Napoca' },
            { value: 'Timișoara', label: 'Timișoara' }
          ]}
        />

        <div className="grid grid-cols-3 gap-3">
          <div className="col-span-2">
            <Field label="Street Name" value={street} onChangeText={setStreet} placeholder="Victoriei Avenue" required />
          </div>
          <div>
            <Field label="No." value={buildingNumber} onChangeText={setBuildingNumber} placeholder="10A" required />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Floor" value={floor} onChangeText={setFloor} placeholder="2" />
          <Field label="Room / Cabinet Number" value={roomNumber} onChangeText={setRoomNumber} placeholder="201" required />
        </div>
      </div>

      {/* Dynamic Services Array Block */}
      <div className="rounded-2xl p-6 mb-6 shadow-sm border bg-white border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold m-0 text-gray-800">Offered Medical Services</h3>
          <button type="button" onClick={addServiceType} className="px-3 py-2 rounded-lg flex items-center border-none cursor-pointer hover:bg-blue-600 bg-blue-500 transition-colors focus:outline-none">
            <MdAdd size={16} color="white" /><span className="text-white text-sm font-medium ml-1">Add Service</span>
          </button>
        </div>

        {services.map((service, index) => (
          <div key={service.id} className="mb-4 border border-gray-200 rounded-xl p-4 bg-gray-50">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-base font-medium text-gray-800 m-0">Service #{index + 1}</h4>
              {services.length > 1 && (
                <button type="button" onClick={() => removeServiceType(service.id)} className="p-1 bg-transparent border-none cursor-pointer focus:outline-none">
                  <MdRemoveCircle size={20} className="text-red-500 hover:text-red-600" />
                </button>
              )}
            </div>
            <div className="mb-3">
              <Field label="Service Name" value={service.name} onChangeText={(val) => updateServiceType(service.id, 'name', val)} placeholder="General Consultation" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Duration (mins)" type="number" value={service.duration} onChangeText={(val) => updateServiceType(service.id, 'duration', val)} placeholder="30" required />
              <Field label="Price (RON)" type="number" value={service.price} onChangeText={(val) => updateServiceType(service.id, 'price', val)} placeholder="150" required />
            </div>
          </div>
        ))}
      </div>

      <button type="submit" className="w-full rounded-2xl py-4 flex justify-center items-center mt-2 mb-12 shadow-sm border-none cursor-pointer bg-blue-500 hover:bg-blue-600 transition-colors focus:outline-none">
        <MdSave size={20} color="white" />
        <span className="text-white text-base font-semibold ml-2">
          {submitButtonText || 'Save Record'}
        </span>
      </button>

    </form>
  );
};

export default DoctorForm;