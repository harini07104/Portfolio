import React from 'react';

export const Github = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.12-.34 6.4-1.5 6.4-6.98 0-1.5-.5-2.7-1.3-3.7.13-.3.6-1.7-.13-3.6 0 0-1.1-.3-3.7 1.4a12.8 12.8 0 0 0-6.8 0C6.1 1.7 5 2 5 2c-.7 1.9-.2 3.3-.1 3.6A5.5 5.5 0 0 0 3.6 9.3c0 5.4 3.3 6.6 6.4 6.98A4.8 4.8 0 0 0 9 19.3v4.7" />
  </svg>
);

export const Linkedin = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
