import React from 'react';
import { MdClose } from 'react-icons/md';

const BaseModal = ({ isOpen, onClose, title, children, footer, maxWidth = "max-w-2xl" }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className={`bg-white rounded-lg shadow-lg ${maxWidth} w-full max-h-[90vh] overflow-y-auto flex flex-col`}>
        
        {/* Sticky Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-xl font-bold text-gray-800 m-0">{title}</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors border-none bg-transparent cursor-pointer"
            aria-label="Close modal"
          >
            <MdClose size={24} className="text-gray-700" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="px-6 py-4 flex-1">
          {children}
        </div>

        {/* Sticky Footer (Optional) */}
        {footer && (
          <div className="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4 flex justify-end gap-3">
            {footer}
          </div>
        )}
        
      </div>
    </div>
  );
};

export default BaseModal;