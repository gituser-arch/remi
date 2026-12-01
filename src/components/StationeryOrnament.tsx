import React from 'react';

interface StationeryOrnamentProps {
  variant?: 'sealed' | 'ivory' | 'finale';
}

const CornerFloral: React.FC<{ className?: string; petalFill: string }> = ({
  className = '',
  petalFill,
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 120 120"
    fill="none"
    className={className}
  >
    {/* Fine botanical stem */}
    <path
      d="M12 104 C16 62 34 32 88 16"
      stroke="currentColor"
      strokeWidth="1.05"
      strokeLinecap="round"
    />
    <path
      d="M18 68 C40 58 58 42 74 20"
      stroke="currentColor"
      strokeWidth="0.75"
      strokeDasharray="2 3"
      opacity="0.65"
    />
    {/* Soft rose bloom */}
    <path
      d="M26 52 C18 40 24 26 36 28 C38 40 34 49 26 52Z"
      fill={petalFill}
      fillOpacity="0.65"
      stroke="currentColor"
      strokeWidth="0.9"
    />
    <path
      d="M52 30 C49 18 61 12 70 21 C65 31 58 33 52 30Z"
      fill={petalFill}
      fillOpacity="0.6"
      stroke="currentColor"
      strokeWidth="0.9"
    />
    <path
      d="M36 74 C24 72 20 82 28 89 C37 86 40 79 36 74Z"
      fill={petalFill}
      fillOpacity="0.5"
      stroke="currentColor"
      strokeWidth="0.85"
    />
    <circle cx="44" cy="40" r="2.2" fill="currentColor" opacity="0.6" />
    <circle cx="76" cy="28" r="1.6" fill="currentColor" opacity="0.5" />
  </svg>
);

export const StationeryOrnament: React.FC<StationeryOrnamentProps> = ({
  variant = 'ivory',
}) => {
  const isFinale = variant === 'finale';
  const strokeColor = isFinale
    ? 'text-[#F2B8C6]/40'
    : variant === 'sealed'
      ? 'text-[#9A4E61]/45'
      : 'text-[#B57282]/40';
  const borderOuter = isFinale
    ? 'border-[#F2B8C6]/25'
    : variant === 'sealed'
      ? 'border-[#A75F70]/30'
      : 'border-[#C78F9C]/35';
  const borderInner = isFinale
    ? 'border-[#E4CBB0]/15'
    : 'border-[#D9B996]/35';
  const petalFill = isFinale ? '#D97B93' : '#F3C7D0';

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Double Hairline Engraved Frame */}
      <div className={`absolute inset-2.5 border sm:inset-4 ${borderOuter}`} />
      <div className={`absolute inset-3.5 border sm:inset-5 ${borderInner}`} />

      {/* Four Botanical Corner Flourishes */}
      <CornerFloral
        petalFill={petalFill}
        className={`absolute left-3 top-3 h-16 w-16 sm:left-5 sm:top-5 sm:h-24 sm:w-24 ${strokeColor}`}
      />
      <CornerFloral
        petalFill={petalFill}
        className={`absolute right-3 top-3 h-16 w-16 scale-x-[-1] sm:right-5 sm:top-5 sm:h-24 sm:w-24 ${strokeColor}`}
      />
      <CornerFloral
        petalFill={petalFill}
        className={`absolute bottom-3 left-3 h-16 w-16 scale-y-[-1] sm:bottom-5 sm:left-5 sm:h-24 sm:w-24 ${strokeColor}`}
      />
      <CornerFloral
        petalFill={petalFill}
        className={`absolute bottom-3 right-3 h-16 w-16 rotate-180 sm:bottom-5 sm:right-5 sm:h-24 sm:w-24 ${strokeColor}`}
      />
    </div>
  );
};
