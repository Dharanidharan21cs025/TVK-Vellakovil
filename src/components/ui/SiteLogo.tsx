'use client';

import React from 'react';

interface SiteLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  alt?: string;
}

const SIZE_CLASSES: Record<NonNullable<SiteLogoProps['size']>, string> = {
  sm: 'w-9 h-9',
  md: 'w-11 h-11',
  lg: 'w-14 h-14',
  xl: 'w-20 h-20',
};

export const SiteLogo: React.FC<SiteLogoProps> = ({
  size = 'md',
  className = '',
  alt = 'TVK Vellakovil East Union Emblem',
}) => {
  return (
    <div
      className={`${SIZE_CLASSES[size]} rounded-xl overflow-hidden shrink-0 bg-tvkYellow-400 shadow-card flex items-center justify-center ${className}`}
    >
      <img
        src="/images/tvk-vijay-emblem.png"
        alt={alt}
        className="w-full h-full object-cover rounded-xl"
      />
    </div>
  );
};
