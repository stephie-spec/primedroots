import React from 'react';

export const Logo = () => (
  <a href="#home" className="logo">
    <div className="logo-icon">
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 2L10 12H22L16 2Z" fill="currentColor"/>
        <path d="M8 16L14 26H18L12 16H8Z" fill="currentColor" opacity="0.7"/>
        <circle cx="16" cy="16" r="6" fill="currentColor" opacity="0.5"/>
      </svg>
    </div>
    <span>Primed Roots</span>
  </a>
);