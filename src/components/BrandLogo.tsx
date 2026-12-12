import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: {
      spark: 'text-xl',
      lay: 'text-2xl',
      pk: 'text-[10px]',
      splash: 'w-7 h-5 -top-2 -right-3',
    },
    md: {
      spark: 'text-2xl sm:text-[26px]',
      lay: 'text-[30px] sm:text-[34px]',
      pk: 'text-[11px]',
      splash: 'w-8 h-6 -top-2.5 -right-3.5',
    },
    lg: {
      spark: 'text-3xl sm:text-4xl',
      lay: 'text-4xl sm:text-[46px]',
      pk: 'text-xs',
      splash: 'w-10 h-7 -top-3 -right-4',
    },
  }[size];

  return (
    <span className={`inline-flex items-baseline relative select-none whitespace-nowrap shrink-0 ${className}`}>
      <span
        className={`font-display font-extrabold tracking-tight text-white uppercase leading-none ${sizes.spark}`}
      >
        SPARK
      </span>
      <span
        className={`font-display font-extrabold tracking-tight text-[#6CC9F4] uppercase leading-none ${sizes.lay}`}
      >
        LAY
      </span>
      <span
        className={`font-display font-bold tracking-widest text-white/75 uppercase ml-0.5 leading-none ${sizes.pk}`}
      >
        .PK
      </span>

      {/* Water-splash vector graphic */}
      <svg
        viewBox="0 0 48 32"
        fill="none"
        aria-hidden="true"
        className={`absolute pointer-events-none ${sizes.splash}`}
      >
        <path
          d="M6 25C11 13 22 6 36 8C30 11 23 15 19 22"
          stroke="#6CC9F4"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M15 26C21 17 30 13 42 15C36 17 31 20 27 25"
          stroke="#A8E2FB"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.85"
        />
        <circle cx="40" cy="7" r="2" fill="#6CC9F4" />
        <circle cx="45" cy="11" r="1.4" fill="#A8E2FB" />
        <circle cx="29" cy="4" r="1.3" fill="#6CC9F4" />
      </svg>
    </span>
  );
};
