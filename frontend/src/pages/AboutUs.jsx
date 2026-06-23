import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  MdArrowBack, 
  MdInfo, 
  MdLocalHospital, 
  MdPeople, 
  MdStar, 
  MdLocationOn, 
  MdPhone, 
  MdEmail, 
  MdAccessTime 
} from 'react-icons/md';

const AboutUs = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      <div className="flex-1 px-4 pt-6 overflow-y-auto pb-24 max-w-2xl mx-auto w-full">

        {/* Header Hero */}
        <div className="flex flex-col items-center mb-8 text-center animate-fade-in">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <MdLocalHospital size={40} className="text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold m-0 text-gray-800">ProgMed</h1>
          <p className="text-base mt-2 m-0 text-gray-500 max-w-md">
            Providing exceptional healthcare with compassion, innovation, and excellence since 2022.
          </p>
        </div>

        <div className="flex flex-col gap-5">
          
          {/* Mission Card */}
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <div className="flex items-center gap-2 mb-3">
              <MdInfo size={22} className="text-blue-500" />
              <h2 className="text-lg font-semibold text-gray-800 m-0">Who We Are</h2>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed m-0">
              At ProgMed, our mission is to put patients first. We are a multi-specialty medical facility dedicated to delivering personalized, comprehensive care. Our team of expert physicians, nurses, and support staff work together to ensure you receive the best possible treatment in a warm, welcoming environment.
            </p>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200 flex flex-col items-center text-center">
              <MdPeople size={28} className="text-blue-500 mb-2" />
              <span className="text-xl font-bold text-gray-800">25+</span>
              <span className="text-xs text-gray-500 mt-1">Specialists</span>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200 flex flex-col items-center text-center">
              <MdStar size={28} className="text-blue-500 mb-2" />
              <span className="text-xl font-bold text-gray-800">10k+</span>
              <span className="text-xs text-gray-500 mt-1">Happy Patients</span>
            </div>
          </div>

          {/* Documents Card */}
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <div className="flex items-center gap-2 mb-3">
              <MdInfo size={22} className="text-blue-500" />
              <h2 className="text-lg font-semibold text-gray-800 m-0">Documents  to bring to your next appointment</h2>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed m-0">
              Please bring your government-issued ID, health insurance card, and any relevant medical records or test results. This will help us provide you with the best care possible and ensure a smooth check-in process.
            </p>
          </div>

          {/* Contact & Location Card */}
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800 m-0 mb-4">Contact & Location</h2>
            
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <MdLocationOn size={20} className="text-gray-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-gray-800 m-0">Address</p>
                  <p className="text-sm text-gray-600 m-0 mt-0.5">123 Medical Plaza, Suite 200<br/>New York, NY 10001</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MdPhone size={20} className="text-gray-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-gray-800 m-0">Phone</p>
                  <p className="text-sm text-gray-600 m-0 mt-0.5">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MdEmail size={20} className="text-gray-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-gray-800 m-0">Email</p>
                  <p className="text-sm text-gray-600 m-0 mt-0.5 break-all">contact@medclinic.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-2 border-t border-gray-100 mt-1">
                <MdAccessTime size={20} className="text-gray-400 mt-0.5 shrink-0" />
                <div className="w-full">
                  <p className="text-sm font-medium text-gray-800 m-0 mb-1">Working Hours</p>
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Mon - Fri</span>
                    <span>08:00 - 20:00</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Saturday</span>
                    <span>09:00 - 15:00</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Sunday</span>
                    <span className="text-red-500 font-medium">Closed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AboutUs;