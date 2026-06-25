import React, { useState, useEffect } from 'react';
import { MdLockReset } from 'react-icons/md';
import ValidEmailPass from './ValidEmailPass';

export default function PassResetModal({ isVisible, onClose, onResetPassword, initialEmail = '' }) {
    const [email, setEmail] = useState(initialEmail);
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    
    const [isValidForm, setIsValidForm] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState('');

    // Keep internal email input in sync when login email values update
    useEffect(() => {
        if (isVisible) {
            setEmail(initialEmail);
            setSubmitError('');
            setPassword('');
            setConfirmPassword('');
        }
    }, [isVisible, initialEmail]);

    if (!isVisible) return null;

    const handleSubmit = async () => {
        if (!isValidForm) return;
        
        setSubmitError('');
        setIsSubmitting(true);
        try {
            if (onResetPassword) {
                await onResetPassword(email, password);
            }
            if (onClose) onClose();
        } catch (error) {
            setSubmitError(error.message || 'Failed to update remote profile credential tables.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 flex justify-center items-center bg-black/60 px-6 z-50 backdrop-blur-xs">
            <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl overflow-y-auto max-h-[90vh] border border-gray-100">
                <div className="flex flex-col items-center mb-6">
                    <div className="bg-blue-100 rounded-full p-3 mb-3">
                        <MdLockReset size={30} color="#3B82F6" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-800 text-center m-0">Reset Password</h2>
                    <p className="text-gray-600 text-center mt-2 m-0 text-sm">
                        Enter your identity properties along with a new secure password structure.
                    </p>
                </div>

                {submitError && (
                    <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-4 text-sm">
                        {submitError}
                    </div>
                )}

                <ValidEmailPass 
                    email={email}
                    onEmailChange={setEmail}
                    password={password}
                    onPasswordChange={setPassword}
                    confirmPassword={confirmPassword}
                    onConfirmPasswordChange={setConfirmPassword}
                    onValidationChange={setIsValidForm}
                />

                <div className="flex space-x-3 mt-2">
                    <button 
                        type="button"
                        onClick={onClose}
                        disabled={isSubmitting}
                        className="flex-1 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 rounded-xl py-3 flex items-center justify-center transition-colors border-none cursor-pointer"
                    >
                        <span className="text-gray-700 font-semibold">Cancel</span>
                    </button>

                    <button 
                        type="button"
                        disabled={!isValidForm || isSubmitting}
                        onClick={handleSubmit}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-200 disabled:text-gray-400 text-white rounded-xl py-3 flex items-center justify-center transition-colors border-none cursor-pointer font-semibold"
                    >
                        {isSubmitting ? 'Saving...' : 'Reset Password'}
                    </button>
                </div>
            </div>
        </div>
    );
}