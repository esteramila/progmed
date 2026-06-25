import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdSettings } from 'react-icons/md';
import { FiShield, FiLogOut, FiTrash2, FiChevronRight } from 'react-icons/fi';

// Import the custom hooks
import { useAuth } from '../hooks/useAuth';
import { useDoctors } from '../hooks/useDoctors';
import { usePatients } from '../hooks/usePatients';

const Settings = () => {
  const navigate = useNavigate();

  // Consume hooks
  const { user, logout } = useAuth();
  const { deleteDoctor } = useDoctors();
  const { deletePatient } = usePatients();

  // State
  const [refreshing, setRefreshing] = useState(false);
  const [deletingAccount, setDeletingAccount] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setRefreshing(false);
  };

  const handleLogout = async () => {
    if (window.confirm('Are you sure you want to log out?')) {
      try {
        // useAuth handles the localStorage clearing and state reset
        await logout();
        navigate('/', { replace: true });
      } catch (error) {
        console.error('Error logging out:', error);
      }
    }
  };

  const handleDeleteAccount = async () => {
    const isConfirmed = window.confirm(
      'This action is permanent and cannot be undone. Are you sure you want to delete your account?'
    );

    if (isConfirmed) {
      setDeletingAccount(true);
      try {
        if (!user) {
          throw new Error('Valid User identity parameter not found. Please log in again.');
        }

        const role = user.role || user.userType || 'PATIENT';
        
        // 1. Safely extract the Profile ID (without falling back to user.id!)
        const profileId = role === 'DOCTOR' 
          ? (user.doctor?.id || user.doctorId) 
          : (user.patient?.id || user.patientId);

        // 2. Route the deletion based on whether they have a profile yet
        if (profileId) {
          // They have a profile, delete it via the normal route
          if (role === 'DOCTOR') {
            await deleteDoctor(profileId);
          } else {
            await deletePatient(profileId);
          }
        } else {
          // They ONLY have a User account. Call the new auth fallback route.
          const token = localStorage.getItem('token');
          const response = await fetch(`http://localhost:5003/auth/user/${user.id}`, {
            method: 'DELETE',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}` // Assuming your backend expects a token
            }
          });

          if (!response.ok) {
            throw new Error('Failed to delete the base user account.');
          }
        }

        // Clean up session and redirect
        await logout();
        window.alert('Account Deleted: Your data records have been removed successfully.');
        navigate('/', { replace: true });

      } catch (error) {
        console.error('Error deleting account:', error);
        window.alert(
          `Delete Account Failed: ${error instanceof Error ? error.message : 'Unknown error'}`
        );
      } finally {
        setDeletingAccount(false);
      }
    }
  };

  const ActionRow = ({ label, onPress, icon, isDestructive = false, disabled = false }) => (
    <button
      onClick={onPress}
      disabled={disabled}
      className="w-full flex justify-between items-center py-4 border-b border-gray-200 bg-transparent cursor-pointer hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <div className="flex items-center gap-2">
        {icon}
        <span className={`text-base ${isDestructive ? 'text-red-500' : 'text-gray-800'}`}>
          {label}
        </span>
      </div>
      <FiChevronRight size={20} className="text-gray-500" />
    </button>
  );

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      <div className="flex-1 px-6 pt-8 overflow-y-auto pb-24 max-w-2xl mx-auto w-full">

        {/* Header */}
        <div className="flex flex-col items-center mb-8 mt-4">
          <MdSettings size={64} className="text-blue-500" />
          <h1 className="text-2xl font-semibold mt-4 m-0 text-gray-800">Settings</h1>
        </div>

        {/* Settings List */}
        <div className="flex flex-col">
          <ActionRow
            label="Privacy & Safety Policy"
            icon={<FiShield size={20} className="text-gray-500" />}
            onPress={() => window.open('https://example.com/privacy', '_blank')}
          />

          <ActionRow
            label="Log Out"
            icon={<FiLogOut size={20} className="text-red-500" />}
            onPress={handleLogout}
            isDestructive
          />

          <ActionRow
            label={deletingAccount ? 'Deleting Account...' : 'Delete Account'}
            icon={<FiTrash2 size={20} className="text-red-500" />}
            onPress={deletingAccount ? undefined : handleDeleteAccount}
            isDestructive
            disabled={deletingAccount}
          />
        </div>

        {/* Footer Version Info */}
        <div className="my-10 flex justify-center">
          <span className="text-xs text-gray-500">ProgMed v2.5.3</span>
        </div>
      </div>
    </div>
  );
};

export default Settings;