import React from 'react';

const Alert = ({ message, type = 'error' }) => {
  const isError = type === 'error';
  return (
    <div
      role="status"
      className={`mb-4 rounded px-4 py-3 border ${
        isError ? 'bg-red-50 border-red-200 text-red-800' : 'bg-emerald-50 border-emerald-200 text-emerald-800'
      }`}
    >
      <div className="text-sm">{message}</div>
    </div>
  );
};

export default Alert;
