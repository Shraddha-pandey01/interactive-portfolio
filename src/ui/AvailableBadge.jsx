import React from 'react';

export default function AvailableBadge({ className = "", text = "Available for Opportunities" }) {
  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-success-green/20 bg-success-green/5 text-success-green text-xs font-semibold select-none ${className}`}>
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-green opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-success-green"></span>
      </span>
      <span>{text}</span>
    </div>
  );
}
