import React from 'react';
import { MdCheckCircle, MdRadioButtonUnchecked } from 'react-icons/md';

export function checkCnpValidity(cnp = '') {
  const cleanCnp = cnp.replace(/\D/g, ''); // Strip any accidentally typed characters
  
  const has13Digits = cleanCnp.length === 13;
  
  let hasValidFormat = false;
  if (cleanCnp.length >= 9) {
    const s = parseInt(cleanCnp[0], 10);
    const month = parseInt(cleanCnp.substring(3, 5), 10);
    const day = parseInt(cleanCnp.substring(5, 7), 10);
    const county = parseInt(cleanCnp.substring(7, 9), 10);

    const validS = s >= 1 && s <= 9;
    const validMonth = month >= 1 && month <= 12;
    const validDay = day >= 1 && day <= 31;
    const validCounty = (county >= 1 && county <= 47) || county === 51 || county === 52;

    hasValidFormat = validS && validMonth && validDay && validCounty;
  }

  let hasValidChecksum = false;
  if (has13Digits && hasValidFormat) {
    const digits = cleanCnp.split('').map(Number);
    const weights = [2, 7, 9, 1, 4, 6, 3, 5, 8, 2, 7, 9];
    
    let sum = 0;
    for (let i = 0; i < 12; i++) {
      sum += digits[i] * weights[i];
    }
    
    const remainder = sum % 11;
    const expectedControlDigit = remainder === 10 ? 1 : remainder;
    hasValidChecksum = digits[12] === expectedControlDigit;
  }

  return {
    has13Digits,
    hasValidFormat,
    hasValidChecksum,
    isValid: has13Digits && hasValidFormat && hasValidChecksum
  };
}

export default function ValidCnpChecklist({ cnp = '' }) {
  const { has13Digits, hasValidFormat, hasValidChecksum } = checkCnpValidity(cnp);

  // Do not render requirements box if the user hasn't started typing yet
  if (!cnp) return null;

  return (
    <div className="bg-blue-50 rounded-xl p-4 mt-2 mb-4 border border-blue-100">
      <p className="text-blue-800 text-sm font-semibold mb-2 m-0">CNP Requirements:</p>
      
      {/* Rule 1: Length */}
      <div className="flex items-center mb-1">
        {has13Digits ? 
          <MdCheckCircle size={14} className="text-green-500" /> : 
          <MdRadioButtonUnchecked size={14} className="text-gray-400" />
        }
        <span className={`text-xs ml-2 ${has13Digits ? 'text-green-600 font-medium' : 'text-blue-700'}`}>
          Exactly 13 digits
        </span>
      </div>

      {/* Rule 2: Valid Date/County Codes */}
      <div className="flex items-center mb-1">
        {hasValidFormat ? 
          <MdCheckCircle size={14} className="text-green-500" /> : 
          <MdRadioButtonUnchecked size={14} className="text-gray-400" />
        }
        <span className={`text-xs ml-2 ${hasValidFormat ? 'text-green-600 font-medium' : 'text-blue-700'}`}>
          Valid Birthdate indices & County codes
        </span>
      </div>

      {/* Rule 3: Math Checksum */}
      <div className="flex items-center">
        {hasValidChecksum ? 
          <MdCheckCircle size={14} className="text-green-500" /> : 
          <MdRadioButtonUnchecked size={14} className="text-gray-400" />
        }
        <span className={`text-xs ml-2 ${hasValidChecksum ? 'text-green-600 font-medium' : 'text-blue-700'}`}>
          Valid control digit checksum matching registry standard
        </span>
      </div>
    </div>
  );
}