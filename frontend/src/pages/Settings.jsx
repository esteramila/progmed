import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  MdSettings, MdBugReport, MdClose, MdNavigation, MdRefresh
} from 'react-icons/md';
import {
  FiShield, FiLogOut, FiTrash2, FiChevronRight
} from 'react-icons/fi';

const Settings = () => {
  const navigate = useNavigate();

  // State
  const [refreshing, setRefreshing] = useState(false);
  const [debugModalVisible, setDebugModalVisible] = useState(false);
  const [debugData, setDebugData] = useState(null);
  const [loadingDebug, setLoadingDebug] = useState(false);
  const [deletingAccount, setDeletingAccount] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setRefreshing(false);
  };

  const handleLogout = async () => {
    if (window.confirm('Are you sure you want to log out?')) {
      try {
        localStorage.removeItem('userToken');
        navigate('/', { replace: true });
      } catch (error) {
        console.log('Error logging out:', error);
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
        const userToken = localStorage.getItem('userToken');
        if (!userToken) {
          throw new Error('No user token found');
        }

        const userData = JSON.parse(userToken);
        const userId =
          userData.userData?.id ||
          userData.userData?._id ||
          userData.userData?.doctorId ||
          userData.id ||
          userData._id;

        if (!userId) {
          throw new Error('User ID not found');
        }

        const response = await fetch(
          `https://med-shed-backend.vercel.app/api/deleteUser/${userId}`,
          {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userType: userData.userType }),
          }
        );

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(
            errorData.message || `HTTP ${response.status}: ${response.statusText}`
          );
        }

        localStorage.removeItem('userToken');
        window.alert('Account Deleted: Your account has been successfully deleted.');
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

  const handleDebugDB = async () => {
    setLoadingDebug(true);
    try {
      const response = await fetch('https://med-shed-back.vercel.app/api/debug-db');

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      setDebugData(data);
      setDebugModalVisible(true);
    } catch (error) {
      console.error('Debug DB Error:', error);
      window.alert(
        `Debug Error: Failed to fetch debug data: ${
          error instanceof Error ? error.message : 'Unknown error'
        }`
      );
    } finally {
      setLoadingDebug(false);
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

  const isDev = process.env.NODE_ENV === 'development';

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
            onPress={() => window.open('', '_blank')}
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
