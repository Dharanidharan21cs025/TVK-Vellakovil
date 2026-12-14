import React from 'react';
import { ApplicationStatus } from '@/types';

interface StatusBadgeProps {
  status: ApplicationStatus;
  size?: 'sm' | 'md' | 'lg';
  showTamil?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md', showTamil = true }) => {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs font-semibold',
    lg: 'px-3 py-1.5 text-sm font-semibold',
  };

  switch (status) {
    case 'approved':
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 text-[#218653] font-medium ${sizeClasses[size]}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#218653]"></span>
          {showTamil ? 'ஒப்புதல் அளிக்கப்பட்டது (Approved)' : 'Approved'}
        </span>
      );
    case 'rejected':
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 text-[#C0392B] font-medium ${sizeClasses[size]}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#C0392B]"></span>
          {showTamil ? 'நிராகரிக்கப்பட்டது (Rejected)' : 'Rejected'}
        </span>
      );
    case 'under_review':
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 text-blue-700 font-medium ${sizeClasses[size]}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse"></span>
          {showTamil ? 'பரிசீலனையில் உள்ளது (Under Review)' : 'Under Review'}
        </span>
      );
    case 'pending':
    default:
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 text-[#B7791F] font-medium ${sizeClasses[size]}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#B7791F]"></span>
          {showTamil ? 'நிலுவையில் உள்ளது (Pending)' : 'Pending'}
        </span>
      );
  }
};
