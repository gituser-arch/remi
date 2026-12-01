import React from 'react';
import paperCottonImg from '../assets/images/paper-cotton.jpg';

interface PhysicalStationerySheetProps {
  variant?: 'sealed' | 'ivory' | 'finale';
  children: React.ReactNode;
  className?: string;
}

export const PhysicalStationerySheet: React.FC<PhysicalStationerySheetProps> = ({
  variant = 'ivory',
  children,
  className = '',
}) => {
  const isFinale = variant === 'finale';
  const isSealed = variant === 'sealed';

  const activeSurfaceClass = isFinale
    ? 'parchment-finale sheet-shadow-dark'
    : isSealed
      ? 'parchment-sealed sheet-shadow'
      : 'parchment-ivory sheet-shadow';

  return (
    <div className="relative mx-auto flex w-full max-w-[940px] flex-1 flex-col items-stretch justify-center">
      {/* Underlying Stacked Cotton Sheet #2 */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 translate-x-[3px] translate-y-[5px] -rotate-[0.8deg] rounded-[3px] transition-colors duration-700 ${
          isFinale
            ? 'bg-[#2C0B16]/90 shadow-2xl'
            : 'border border-[#D5B5BD]/65 bg-[#EED6DB] shadow-[0_14px_34px_rgba(66,16,30,0.18)]'
        }`}
      />

      {/* Underlying Stacked Cotton Sheet #1 */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -translate-x-[2px] translate-y-[2px] rotate-[0.55deg] rounded-[3px] transition-colors duration-700 ${
          isFinale
            ? 'bg-[#360E1B]/95 shadow-xl'
            : 'border border-[#DFC3CA]/75 bg-[#F4DFE3] shadow-[0_10px_26px_rgba(66,16,30,0.14)]'
        }`}
      />

      {/* Main Active Stationery Sheet */}
      <div
        className={`relative flex min-h-[calc(100dvh-16px)] w-full flex-col overflow-hidden rounded-[2px] transition-colors duration-700 sm:min-h-[calc(100dvh-32px)] ${activeSurfaceClass} ${className}`}
      >
        {/* Real Macro Handmade Cotton Paper Fiber Texture */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-0 bg-repeat ${
            isFinale
              ? 'opacity-15 mix-blend-soft-light'
              : isSealed
                ? 'opacity-50 mix-blend-multiply'
                : 'opacity-38 mix-blend-multiply'
          }`}
          style={{
            backgroundImage: `url(${paperCottonImg})`,
            backgroundSize: '460px 460px',
          }}
        />

        {/* Subtle Organic Deckle-Edge Cotton Bevel */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 1400"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full opacity-55"
        >
          <path
            d="M4,4 Q250,1 500,5 T996,4 Q999,350 995,700 T996,1396 Q750,1399 500,1395 T4,1396 Q1,1050 5,700 T4,4 Z"
            fill="none"
            stroke={isFinale ? 'rgba(242,184,198,0.22)' : 'rgba(255,255,255,0.75)'}
            strokeWidth="2.5"
          />
        </svg>

        {children}
      </div>
    </div>
  );
};
