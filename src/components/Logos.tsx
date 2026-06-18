import {StrictMode} from 'react';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

// Logo 1: Absensi Sekolah
// Stylized elegant school book + checklist icon in modern emerald green
export const AbsensiSekolahLogo: React.FC<LogoProps> = ({ className = '', size = 120 }) => {
  return (
    <div 
      className={`relative flex items-center justify-center rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 select-none overflow-hidden border border-emerald-100 dark:border-emerald-900/30 shadow-md ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Decorative subtle background waves */}
      <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-emerald-200/30 dark:bg-emerald-800/20 rounded-full blur-xl" />
      <div className="absolute -top-6 -left-6 w-16 h-16 bg-emerald-300/20 dark:bg-emerald-700/10 rounded-full blur-xl" />
      
      <svg 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg" 
        className="w-16 h-16 text-emerald-600 dark:text-emerald-400 drop-shadow-sm"
      >
        {/* Book structure */}
        <path 
          d="M20 25C20 22.2386 22.2386 20 25 20H75C77.7614 20 80 22.2386 80 25V75C80 77.7614 77.7614 80 75 80H25C22.2386 80 20 77.7614 20 75V25Z" 
          fill="currentColor" 
          fillOpacity="0.1" 
          stroke="currentColor" 
          strokeWidth="4" 
          strokeLinejoin="round"
        />
        {/* Pages decoration */}
        <path 
          d="M28 20V80" 
          stroke="currentColor" 
          strokeWidth="4" 
          strokeLinecap="round"
        />
        {/* Roster list lines */}
        <path 
          d="M40 35H68" 
          stroke="currentColor" 
          strokeWidth="4" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
        <path 
          d="M40 50H68" 
          stroke="currentColor" 
          strokeWidth="4" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
        <path 
          d="M40 65H58" 
          stroke="currentColor" 
          strokeWidth="4" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
        {/* Green checkmarks on the left page margin area */}
        <path 
          d="M32 35L34 37L37 34" 
          stroke="currentColor" 
          strokeWidth="3.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
        <path 
          d="M32 50L34 52L37 49" 
          stroke="currentColor" 
          strokeWidth="3.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
        <path 
          d="M32 65L34 67L37 64" 
          stroke="currentColor" 
          strokeWidth="3.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

// Logo 2: ZeroEffort
// High-fidelity reproduction of input_file_0.png
// Represents a dark rounded rectangle with golden-yellow concentric circles, inner "Rp" text, and an overlaid bold checkmark.
export const ZeroEffortLogo: React.FC<LogoProps> = ({ className = '', size = 120 }) => {
  return (
    <div 
      className={`relative flex items-center justify-center rounded-2xl bg-[#0a0a0c] select-none border border-zinc-800 shadow-xl overflow-hidden ${className}`}
      style={{ width: size, height: size }}
    >
      <svg 
        viewBox="0 0 100 100" 
        className="w-16 h-16"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Concentric outer circle (FGD Yellowish-Gold #f1c40f style) */}
        <circle 
          cx="46" 
          cy="52" 
          r="30" 
          stroke="#EAB308" 
          strokeWidth="4.5" 
          fill="none" 
        />
        
        {/* Concentric inner circle */}
        <circle 
          cx="46" 
          cy="52" 
          r="14" 
          stroke="#EAB308" 
          strokeWidth="3.5" 
          fill="none" 
        />
        
        {/* "Rp" currency abbreviation in the center */}
        <text 
          x="46" 
          y="56" 
          fill="#EAB308" 
          fontSize="10" 
          fontFamily="system-ui, sans-serif" 
          fontWeight="bold" 
          textAnchor="middle"
        >
          Rp
        </text>
        
        {/* Bold checkmark sweeping from center-right to external boundary */}
        {/* Starts on inner circle edge and cuts through and upwards */}
        <path 
          d="M48 50L60 62L82 34" 
          stroke="#EAB308" 
          strokeWidth="5.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          className="drop-shadow-sm"
        />
      </svg>
    </div>
  );
};

// Logo 3: Secure Exambrowser Kiosk (Fairmark)
// High-fidelity reproduction of input_file_1.png
// Represents a blueprint/grid blue-purple rounded rectangle with a white shield in the center, hosting a dark blue padlock inside.
export const ExambrowserLogo: React.FC<LogoProps> = ({ className = '', size = 120 }) => {
  return (
    <div 
      className={`relative flex items-center justify-center rounded-2xl bg-[#0d1e63] logo-tech-grid select-none border border-[#1b2a75] shadow-xl overflow-hidden ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Ambient glow spotlight in local space */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-indigo-500/10 rounded-full blur-md" />

      {/* Main vector representation of the Shield and Lock matching the input_file_1.png perfectly */}
      <svg 
        viewBox="0 0 100 100" 
        className="w-20 h-20 relative z-10"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* White Shield shape */}
        <path 
          d="M50 12 C66 12, 85 16, 85 28 C85 54, 62 82, 50 90 C38 82, 15 54, 15 28 C15 16, 34 12, 50 12 Z" 
          fill="white" 
          stroke="#001a57"
          strokeWidth="1.5"
        />
        
        {/* Blue Padlock inside - perfectly drawn & centered */}
        {/* Shackle */}
        <path 
          d="M38 46V38C38 31.37 43.37 26 50 26C56.63 26 62 31.37 62 38V46" 
          stroke="#0d1e63" 
          strokeWidth="6" 
          strokeLinecap="round"
          fill="none"
        />
        {/* Lock Body */}
        <rect 
          x="32" 
          y="44" 
          width="36" 
          height="28" 
          rx="6" 
          fill="#0d1e63" 
        />
        {/* Lock Inner Hole (Keyhole/Circle) */}
        <circle 
          cx="50" 
          cy="55" 
          r="4.5" 
          fill="white" 
        />
        <path 
          d="M50 59.5V66" 
          stroke="white" 
          strokeWidth="3.5" 
          strokeLinecap="round" 
        />
      </svg>
    </div>
  );
};
