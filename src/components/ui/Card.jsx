import React from 'react';

export default function Card({ children, className = '', hover = true }) {
  return (
    <div
      className={`glass-card ${hover ? 'glass-card-hover' : ''} p-6 rounded-2xl ${className}`}
    >
      {children}
    </div>
  );
}
