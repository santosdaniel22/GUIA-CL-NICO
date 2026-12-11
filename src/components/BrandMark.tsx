import React from 'react';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function BrandMark({ variant = 'light', className = 'w-7 h-7' }: BrandMarkProps) {
  const isDark = variant === 'dark';
  const strokeColor = isDark ? '#F7F1E7' : '#35151C';
  const heartFill = isDark ? '#C5A36B' : '#672A32';
  const heartFillOpacity = isDark ? 0.2 : 0.12;
  const knockoutColor = isDark ? '#35151C' : '#F7F1E7';
  const bandAidFill = '#D4B47E';
  const padFill = '#FBF8F3';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="none"
      className={className}
    >
      {/* Coração editorial */}
      <path
        d="M16 26.8C16 26.8 4.8 19.8 4.8 11.9C4.8 8.2 7.7 5.4 11.3 5.4C13.6 5.4 15.3 6.6 16 8.1C16.7 6.6 18.4 5.4 20.7 5.4C24.3 5.4 27.2 8.2 27.2 11.9C27.2 19.8 16 26.8 16 26.8Z"
        fill={heartFill}
        fillOpacity={heartFillOpacity}
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Curativo (band-aid) inclinado */}
      <g transform="rotate(-35 16 15.2)">
        {/* Contorno de respiro para separar o curativo da linha do coração */}
        <rect
          x="8.75"
          y="12.1"
          width="14.5"
          height="6.2"
          rx="3.1"
          stroke={knockoutColor}
          strokeWidth="3"
        />
        <rect
          x="8.75"
          y="12.1"
          width="14.5"
          height="6.2"
          rx="3.1"
          fill={bandAidFill}
          stroke="#35151C"
          strokeWidth="1.5"
        />
        <rect
          x="13.8"
          y="12.9"
          width="4.4"
          height="4.6"
          rx="0.8"
          fill={padFill}
          stroke="#35151C"
          strokeWidth="1.1"
        />
        <circle cx="11.4" cy="14.3" r="0.55" fill="#35151C" />
        <circle cx="11.4" cy="16.1" r="0.55" fill="#35151C" />
        <circle cx="20.6" cy="14.3" r="0.55" fill="#35151C" />
        <circle cx="20.6" cy="16.1" r="0.55" fill="#35151C" />
      </g>
    </svg>
  );
}
