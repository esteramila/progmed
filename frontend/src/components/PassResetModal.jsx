import React, { useState } from 'react';
import { MdLockReset } from 'react-icons/md';
import ValidEmailPass from '../components/ValidEmailPass'; // Assuming the path; adjust as needed

export default function PassResetModal({ isVisible, onClose, onResetPassword }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 flex justify-center items-center bg-black/50 px-6 z-50">
            <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl overflow-y-auto max-h-[90vh]">
                <div className="flex flex-col items-center mb-6">
                    <div className="bg-blue-100 rounded-full p-3 mb-3">
                        <MdLockReset size={30} color="#3B82F6" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-800 text-center m-0">Reset Password</h2>
                    <p className="text-gray-600 text-center mt-2 m-0">
                        Enter your new password
                    </p>
                </div>

                <ValidEmailPass 
                    email={email}
                    onEmailChange={setEmail}
                    password={password}
                    onPasswordChange={setPassword}
                    confirmPassword={confirmPassword}
                    onConfirmPasswordChange={setConfirmPassword}
                />

                <div className="flex space-x-3">
                    {/* Fixed onClose reference */}
                    <button 
                        onClick={onClose}
                        className="flex-1 bg-gray-100 hover:bg-gray-200 rounded-xl py-3 flex items-center justify-center transition-colors border-none cursor-pointer"
                    >
                        <span className="text-gray-700 font-semibold">Cancel</span>
                    </button>

                    {/* Fixed submission logic and onClose reference */}
                    <button 
                        onClick={() => {
                            if (onResetPassword) {
                                onResetPassword(email, password);
                            }
                            onClose();
                        }}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 rounded-xl py-3 flex items-center justify-center transition-colors border-none cursor-pointer"
                    >
                        <span className="text-white font-semibold">Reset Password</span>
                    </button>
                </div>
            </div>
        </div>
    );
}