import React from 'react';
import { motion } from 'framer-motion';

interface SilkRibbonProps {
  parted: boolean;
}

export const SilkRibbon: React.FC<SilkRibbonProps> = ({ parted }) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-1/2 z-20 -translate-y-1/2 overflow-visible"
    >
      {/* Left Ribbon Band */}
      <motion.div
        animate={
          parted
            ? { x: -90, opacity: 0, scaleX: 0.85 }
            : { x: 0, opacity: 1, scaleX: 1 }
        }
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'left center' }}
        className="absolute left-0 right-1/2 top-1/2 h-7 -translate-y-1/2 sm:h-8"
      >
        {/* Contact Shadow on Paper */}
        <div className="absolute inset-x-0 top-1.5 h-7 bg-[#541626]/14 blur-[4px]" />
        {/* Silk Fabric Band */}
        <div
          className="relative h-full w-full border-y border-[#F6DDE2]/45"
          style={{
            background:
              'linear-gradient(180deg, #D59CA7 0%, #E7BCC4 26%, #B97785 68%, #9B5968 100%)',
          }}
        >
          {/* Chiffon Pleat Lines */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, transparent, transparent 22px, rgba(255,255,255,0.4) 24px, transparent 26px)',
            }}
          />
          <div className="absolute inset-y-1 right-2 w-12 bg-gradient-to-l from-[#541626]/25 to-transparent" />
        </div>
      </motion.div>

      {/* Right Ribbon Band */}
      <motion.div
        animate={
          parted
            ? { x: 90, opacity: 0, scaleX: 0.85 }
            : { x: 0, opacity: 1, scaleX: 1 }
        }
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'right center' }}
        className="absolute left-1/2 right-0 top-1/2 h-7 -translate-y-1/2 sm:h-8"
      >
        <div className="absolute inset-x-0 top-1.5 h-7 bg-[#541626]/14 blur-[4px]" />
        <div
          className="relative h-full w-full border-y border-[#F6DDE2]/45"
          style={{
            background:
              'linear-gradient(180deg, #D59CA7 0%, #E7BCC4 26%, #B97785 68%, #9B5968 100%)',
          }}
        >
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, transparent, transparent 22px, rgba(255,255,255,0.4) 24px, transparent 26px)',
            }}
          />
          <div className="absolute inset-y-1 left-2 w-12 bg-gradient-to-r from-[#541626]/25 to-transparent" />
        </div>
      </motion.div>

      {/* Flowing Silk Ribbon Tails Draping Downward from Seal */}
      <motion.svg
        viewBox="0 0 220 140"
        fill="none"
        animate={
          parted
            ? { y: 36, opacity: 0, scale: 0.94 }
            : { y: 0, opacity: 1, scale: 1 }
        }
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="absolute left-1/2 top-2 h-28 w-44 -translate-x-1/2 drop-shadow-[0_6px_10px_rgba(68,19,32,0.18)] sm:h-32 sm:w-48"
      >
        <defs>
          <linearGradient id="ribbonTailA" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#A66574" />
            <stop offset="45%" stopColor="#DFB1BA" />
            <stop offset="100%" stopColor="#B87685" />
          </linearGradient>
          <linearGradient id="ribbonTailB" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9C5A69" />
            <stop offset="50%" stopColor="#E6BEC6" />
            <stop offset="100%" stopColor="#C18190" />
          </linearGradient>
        </defs>
        {/* Left Draped Tail */}
        <path
          d="M104 6 C92 38 72 78 52 122 L66 116 L76 128 C92 90 104 48 112 10 Z"
          fill="url(#ribbonTailA)"
          opacity="0.92"
        />
        {/* Right Draped Tail */}
        <path
          d="M114 8 C126 42 146 82 170 124 L154 118 L146 130 C130 92 118 50 108 12 Z"
          fill="url(#ribbonTailB)"
          opacity="0.95"
        />
      </motion.svg>
    </div>
  );
};
