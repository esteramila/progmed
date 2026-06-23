import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  MdMedicalServices, MdEmail, MdLock, MdLogin, 
  MdPersonAdd 
} from 'react-icons/md';

import SecurityCodeModal from '../components/SecurityCodeModal';
import PassResetModal from '../components/PassResetModal';

function Login() {
    const navigate = useNavigate();

    // Modal visibility states
    const [showVerifyEmailModal, setShowVerifyEmailModal] = useState(false);
    const [showResetPasswordModal, setShowResetPasswordModal] = useState(false);
    
    // State to track the email being reset
    const [resetEmail, setResetEmail] = useState('');


    return (
        <div className="flex flex-col min-h-screen bg-gray-50 relative">
            <div className="flex-1 px-6 py-8 overflow-y-auto pb-24">
                
                {/* Header */}
                <div className="flex flex-col items-center mb-8 mt-8">
                    <MdMedicalServices size={50} color="#3B82F6" />
                    <h1 className="text-3xl font-bold text-gray-800 mt-2">ProgMed</h1>
                    <p className="text-base text-gray-600 mt-1">Welcome Back</p>
                </div>

                {/* CREDENTIALS SECTION */}
                <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm max-w-md mx-auto">
                    {/* Email Field */}
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-1 font-medium">Email Address</label>
                        <div className="flex items-center border rounded-xl px-4 py-3 border-gray-300">
                            <MdEmail size={20} color="#6B7280" />
                            <input
                                type="email"
                                placeholder="doctor@example.com"
                                onChange={(e) => setResetEmail(e.target.value)} // Track email for the reset flow
                                className="flex-1 ml-3 text-base text-gray-900 outline-none bg-transparent"
                            />
                        </div>
                    </div>

                    {/* Password Field */}
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-1 font-medium">Password</label>
                        <div className="flex items-center border rounded-xl px-4 py-3 border-gray-300">
                            <MdLock size={20} color="#6B7280" />
                            <input
                                type="password"
                                placeholder="Enter your password"
                                className="flex-1 ml-3 text-base text-gray-900 outline-none bg-transparent"
                            />
                        </div>
                    </div>

                    {/* Forgot Password Link - Opens the Verification/Reset Flow */}
                    <button 
                        onClick={() => setShowVerifyEmailModal(true)}
                        className="block w-full text-right text-blue-600 text-sm font-medium mb-4 bg-transparent border-none cursor-pointer hover:underline"
                    >
                        Forgot Password?
                    </button>
                </div>

                <div className="max-w-md mx-auto">
                    {/* Sign In Button */}
                    <button
                        onClick={() => navigate('/progmed/home')}
                        className="w-full py-4 px-6 rounded-2xl bg-blue-600 hover:bg-blue-700 shadow-sm flex justify-center items-center mb-6 transition-colors">
                        <span className="text-white text-lg font-semibold flex items-center">
                            <MdLogin size={20} className="mr-2" />
                            Sign In
                        </span>
                    </button>

                    {/* Register Link */}
                    <div className="flex flex-col items-center mt-6">
                        <p className="text-gray-600 text-base mb-3">Don't have an account?</p>
                        <a href="/register-patient" className="w-full no-underline block">
                            <button className="w-full bg-white py-3 px-6 rounded-xl shadow-sm border border-blue-200 flex items-center justify-center hover:bg-blue-50 transition-colors">
                                <MdPersonAdd size={18} color="#3B82F6" />
                                <span className="text-blue-600 text-base font-semibold ml-2">Create New Account</span>
                            </button>
                        </a>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex flex-col items-center mt-8">
                    <p className="text-center text-gray-500 text-sm">
                        Schedule your medical appointments with ease. 
                    </p>
                </div>
            </div>

            {/* MODALS */}
            
            <SecurityCodeModal 
                isVisible={showVerifyEmailModal}
                targetEmail={resetEmail} // Passes the email typed in the login box
                onClose={() => setShowVerifyEmailModal(false)}
                onVerify={async (code) => {
                    // TODO: Add actual verification API call here
                    console.log("Verified code:", code);
                    
                    // On success, close this modal and open the password reset one
                    setShowVerifyEmailModal(false);
                    setShowResetPasswordModal(true);
                }}
            />

            <PassResetModal 
                isVisible={showResetPasswordModal}
                onClose={() => setShowResetPasswordModal(false)}
                onResetPassword={(email, newPassword) => {
                    // TODO: Add actual API call to reset password here
                    console.log("Resetting password for:", email);
                }}
            />
        </div>
    );
}

export default Login;