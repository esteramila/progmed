import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  MdMedicalServices, MdEmail, MdLock, MdLogin, 
  MdPersonAdd 
} from 'react-icons/md';

import SecurityCodeModal from '../components/SecurityCodeModal';
import PassResetModal from '../components/PassResetModal';

// Import your custom hook (adjust the path if necessary based on your folder structure)
import { useAuth } from '../hooks/useAuth';

function Login() {
    const navigate = useNavigate();
    
    // Destructure the needed methods and states from your hook
    const { 
        login, 
        requestPasswordReset, 
        resetPassword, 
        loading, 
        error: authError 
    } = useAuth();

    // Form payload states
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [formError, setFormError] = useState('');

    // Modal visibility and flow states
    const [showVerifyEmailModal, setShowVerifyEmailModal] = useState(false);
    const [showResetPasswordModal, setShowResetPasswordModal] = useState(false);
    const [resetCode, setResetCode] = useState(''); // Stores the code from the first modal

    const handleLogin = async (e) => {
        e.preventDefault();
        setFormError('');

        if (!email || !password) {
            setFormError('Please fill in all fields.');
            return;
        }

        try {
            // 1. Capture the response data from your login function
            const data = await login(email, password);
            
            // 2. Extract the user's role
            const userRole = data.user.role; 

            // 3. Route them to the correct dashboard based on their role
            if (userRole === 'DOCTOR') {
                navigate('/progmed/calendar');
            } else if (userRole === 'PATIENT') {
                navigate('/progmed/home');
            } else if (userRole === 'CLINIC') {
                navigate('/progmed/register-doctor'); 
            } else {
                navigate('/progmed/settings');
            }

        } catch (err) {
            console.error("Login failed:", err);
        }
    };

    // Combine local validation errors with backend authentication errors
    const displayError = formError || authError;

    return (
        <div className="flex flex-col min-h-screen bg-gray-50 relative">
            <div className="flex-1 px-6 py-8 overflow-y-auto pb-24">
                
                {/* Header */}
                <div className="flex flex-col items-center mb-8 mt-8">
                    <MdMedicalServices size={50} color="#3B82F6" />
                    <h1 className="text-3xl font-bold text-gray-800 mt-2">ProgMed</h1>
                    <p className="text-base text-gray-600 mt-1">Welcome Back</p>
                </div>

                <form onSubmit={handleLogin} className="max-w-md mx-auto w-full">
                    {/* Error Alerts */}
                    {displayError && (
                        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-4 text-sm">
                            {displayError}
                        </div>
                    )}

                    {/* CREDENTIALS SECTION */}
                    <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
                        {/* Email Field */}
                        <div className="mb-4">
                            <label className="block text-gray-700 mb-1 font-medium">Email Address</label>
                            <div className="flex items-center border rounded-xl px-4 py-3 border-gray-300 bg-transparent focus-within:border-blue-500 transition-colors">
                                <MdEmail size={20} color="#6B7280" />
                                <input
                                    type="email"
                                    placeholder="doctor@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="flex-1 ml-3 text-base text-gray-900 outline-none bg-transparent"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password Field */}
                        <div className="mb-4">
                            <label className="block text-gray-700 mb-1 font-medium">Password</label>
                            <div className="flex items-center border rounded-xl px-4 py-3 border-gray-300 bg-transparent focus-within:border-blue-500 transition-colors">
                                <MdLock size={20} color="#6B7280" />
                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="flex-1 ml-3 text-base text-gray-900 outline-none bg-transparent"
                                    required
                                />
                            </div>
                        </div>

                        {/* Forgot Password Link */}
                        <button 
                            type="button"
                            onClick={async () => {
                                setFormError('');
                                if (email) {
                                    try {
                                        await requestPasswordReset(email);
                                        setShowVerifyEmailModal(true);
                                    } catch (err) {
                                        setFormError('Failed to send reset code. Please check your email and try again.');
                                    }
                                } else {
                                    setFormError('Please type your email address first to request a code.');
                                }
                            }}
                            className="block w-full text-right text-blue-600 text-sm font-medium mb-4 bg-transparent border-none cursor-pointer hover:underline"
                        >
                            Forgot Password?
                        </button>
                    </div>

                    {/* Sign In Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 px-6 rounded-2xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 shadow-sm flex justify-center items-center mb-6 transition-colors border-none cursor-pointer">
                        <span className="text-white text-lg font-semibold flex items-center">
                            <MdLogin size={20} className="mr-2" />
                            {loading ? 'Signing In...' : 'Sign In'}
                        </span>
                    </button>
                </form>

                {/* Register Link Component */}
                <div className="max-w-md mx-auto w-full">
                    <div className="flex flex-col items-center mt-6">
                        <p className="text-gray-600 text-base mb-3">Don't have an account?</p>
                        <a href="/register-patient" className="w-full no-underline block">
                            <button className="w-full bg-white py-3 px-6 rounded-xl shadow-sm border border-blue-200 flex items-center justify-center hover:bg-blue-50 transition-colors cursor-pointer">
                                <MdPersonAdd size={18} color="#3B82F6" />
                                <span className="text-blue-600 text-base font-semibold ml-2">Create New Account</span>
                            </button>
                        </a>
                    </div>
                </div>

                {/* Footer Disclaimer */}
                <div className="flex flex-col items-center mt-8">
                    <p className="text-center text-gray-500 text-sm">
                        Schedule your medical appointments with ease. 
                    </p>
                </div>
            </div>

            {/* MODALS FLOW */}
            <SecurityCodeModal 
                isVisible={showVerifyEmailModal}
                targetEmail={email} 
                onClose={() => setShowVerifyEmailModal(false)}
                onVerify={(code) => {
                    // Save the code locally so we can pass it to the resetPassword function later
                    setResetCode(code);
                    setShowVerifyEmailModal(false);
                    setShowResetPasswordModal(true);
                }}
            />

            <PassResetModal 
                isVisible={showResetPasswordModal}
                initialEmail={email}
                onClose={() => setShowResetPasswordModal(false)}
                onResetPassword={async (targetEmail, newPassword) => {
                    try {
                        // Pass the stored code and the new password to your hook
                        await resetPassword(resetCode, newPassword);
                        setShowResetPasswordModal(false);
                        setResetCode(''); // Clear code from state after success
                        alert("Password successfully reset! You can now log in.");
                    } catch (err) {
                        console.error("Failed to reset password:", err);
                        // The PassResetModal could ideally handle its own local errors too
                    }
                }}
            />
        </div>
    );
}

export default Login;