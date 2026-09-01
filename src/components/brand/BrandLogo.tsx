'use client';

import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  showBadge?: boolean;
  subtitle?: string;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showText = true,
  showBadge = false,
  subtitle,
  className = ''
}) => {
  const sizeMap = {
    sm: { box: 'w-8 h-8 rounded-xl', icon: 'w-4.5 h-4.5', text: 'text-sm' },
    md: { box: 'w-10 h-10 rounded-2xl', icon: 'w-6 h-6', text: 'text-base' },
    lg: { box: 'w-12 h-12 rounded-2xl', icon: 'w-7 h-7', text: 'text-xl' },
    xl: { box: 'w-16 h-16 rounded-3xl', icon: 'w-10 h-10', text: 'text-2xl' }
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* 3D Geometric Logo Box */}
      <div
        className={`${currentSize.box} relative overflow-hidden bg-gradient-to-br from-rose-600 via-red-600 to-rose-700 p-[1.5px] shadow-lg shadow-rose-600/25 shrink-0 group`}
      >
        <div className="w-full h-full rounded-[inherit] bg-gradient-to-br from-rose-600 via-red-600 to-rose-700 flex items-center justify-center relative overflow-hidden">
          {/* Subtle Glow Overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.4),transparent_70%)]" />

          {/* Clean Vector Mountain Peak + Document ATS Checkmark SVG */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className={`${currentSize.icon} text-white drop-shadow-md transition-transform duration-300 group-hover:scale-105`}
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Mountain Peak Geometric Poly */}
            <path
              d="M12 2.5L2.5 19H8L12 11.5L16 19H21.5L12 2.5Z"
              fill="currentColor"
              fillOpacity="0.95"
            />
            {/* Middle Sharp Ridge */}
            <path
              d="M12 2.5L7.5 19H10.5L12 16L13.5 19H16.5L12 2.5Z"
              fill="url(#peak-glow)"
              fillOpacity="0.8"
            />
            {/* ATS Checkmark / Horizon Line */}
            <path
              d="M9 13.5L11.5 16L19.5 7.5"
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <defs>
              <linearGradient id="peak-glow" x1="12" y1="2.5" x2="12" y2="19" gradientUnits="userSpaceOnUse">
                <stop stopColor="#ffffff" stopOpacity="0.6" />
                <stop offset="1" stopColor="#ffe4e6" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className="leading-tight shrink-0">
          <div className="flex items-center gap-1.5">
            <span className={`font-black ${currentSize.text} tracking-tight text-slate-900 whitespace-nowrap`}>
              Career<span className="bg-gradient-to-r from-rose-600 to-red-600 bg-clip-text text-transparent">Peak</span>
            </span>
            {showBadge && (
              <span className="hidden sm:inline-flex px-2 py-0.5 text-[9px] sm:text-[10px] font-black uppercase tracking-wider rounded-md bg-rose-50 text-rose-700 border border-rose-200 shadow-2xs whitespace-nowrap">
                ATS PRO
              </span>
            )}
          </div>
          {subtitle && (
            <p className="text-[10px] text-rose-600 font-extrabold uppercase tracking-wider mt-0.5 whitespace-nowrap">
              {subtitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
