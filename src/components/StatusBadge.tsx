import React from 'react';
import { ApplicationStatus } from '@/types';

interface StatusBadgeProps {
  status: ApplicationStatus;
  size?: 'sm' | 'md' | 'lg';
  showTamil?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md', showTamil = true }) => {
  const sizeClasses = {
    sm: 'px-2.5 py-0.5 text-xs',
    md: 'px-3 py-1 text-xs font-medium',
    lg: 'px-3.5 py-1.5 text-sm font-medium',
  };

  switch (status) {
    case 'approved':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 text-emerald-700 font-medium ${sizeClasses[size]}`}>
          <span className="w-1.5 h-1.5 rounded-xl bg-emerald-600" />
          {showTamil ? 'ஒப்புதல் அளிக்கப்பட்டது (Approved)' : 'Approved'}
        </span>
      );
    case 'rejected':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-xl bg-tvkRed-50 text-tvkRed-700 font-medium ${sizeClasses[size]}`}>
          <span className="w-1.5 h-1.5 rounded-xl bg-tvkRed-700" />
          {showTamil ? 'நிராகரிக்கப்பட்டது (Rejected)' : 'Rejected'}
        </span>
      );
    case 'under_review':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-xl bg-tvkYellow-100 text-tvkRed-800 font-medium ${sizeClasses[size]}`}>
          <span className="w-1.5 h-1.5 rounded-xl bg-tvkRed-700 animate-pulse" />
          {showTamil ? 'பரிசீலனையில் உள்ளது (Under Review)' : 'Under Review'}
        </span>
      );
    case 'pending':
    default:
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-xl bg-amber-50 text-amber-800 font-medium ${sizeClasses[size]}`}>
          <span className="w-1.5 h-1.5 rounded-xl bg-amber-600" />
          {showTamil ? 'நிலுவையில் உள்ளது (Pending)' : 'Pending'}
        </span>
      );
  }
};
