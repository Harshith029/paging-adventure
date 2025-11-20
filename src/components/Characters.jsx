import React from 'react';

export const CharOS = ({ emotion = 'happy', className }) => (
  <svg viewBox="0 0 100 100" className={`w-24 h-24 drop-shadow-lg ${className}`}>
    <circle cx="50" cy="50" r="45" fill="#3b82f6" stroke="#2563eb" strokeWidth="2" />
    <rect x="30" y="35" width="15" height="15" fill="white" rx="2" />
    <rect x="55" y="35" width="15" height="15" fill="white" rx="2" />
    {emotion === 'panic' ? (
      <path d="M 30 75 Q 50 60 70 75" stroke="white" strokeWidth="3" fill="none" />
    ) : (
      <path d="M 30 65 Q 50 80 70 65" stroke="white" strokeWidth="3" fill="none" />
    )}
    <text x="50" y="25" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold" fontFamily="monospace">KERNEL</text>
  </svg>
);

export const CharCPU = ({ className }) => (
  <svg viewBox="0 0 100 100" className={`w-24 h-24 drop-shadow-lg ${className}`}>
    <rect x="10" y="10" width="80" height="80" fill="#10b981" rx="10" stroke="#059669" strokeWidth="2" />
    <rect x="25" y="25" width="50" height="50" fill="#064e3b" rx="5" />
    <path d="M 25 40 L 75 40 M 25 60 L 75 60 M 40 25 L 40 75 M 60 25 L 60 75" stroke="#34d399" strokeWidth="2" />
    <circle cx="35" cy="35" r="3" fill="#34d399" className="animate-pulse" />
    <text x="50" y="95" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="bold" fontFamily="monospace">CPU</text>
  </svg>
);

export const CharDisk = ({ className }) => (
  <svg viewBox="0 0 100 100" className={`w-24 h-24 drop-shadow-lg ${className}`}>
    <rect x="20" y="20" width="60" height="60" fill="#64748b" rx="5" stroke="#475569" strokeWidth="2" />
    <circle cx="50" cy="50" r="20" fill="#cbd5e1" />
    <circle cx="50" cy="50" r="5" fill="#64748b" />
    <path d="M 50 50 L 70 30" stroke="white" strokeWidth="3" className="animate-spin origin-center" style={{transformOrigin: '50px 50px'}} />
    <text x="50" y="90" textAnchor="middle" fill="#64748b" fontSize="12" fontWeight="bold" fontFamily="monospace">DISK</text>
  </svg>
);