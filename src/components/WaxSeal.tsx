import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import waxSealImg from '../assets/images/wax-seal-r.jpg';
import { CutoutImage } from './CutoutImage';

export type SealPhase = 'idle' | 'pressed' | 'cracking' | 'dissolved';

interface WaxSealProps {
  phase: SealPhase;
  onPress: () => void;
  ariaLabel: string;
}

interface WaxEmber {
  id: number;
  angle: number;
  distance: number;
  size: number;
  color: string;
  delay: number;
}

export const WaxSeal: React.FC<WaxSealProps> = ({
  phase,
  onPress,
  ariaLabel,
}) => {
  const embers = useMemo<WaxEmber[]>(() => {
    const palette = ['#7A1930', '#A83F58', '#DF9DAA', '#E7C8A4', '#5A0E20'];
    return Array.from({ length: 28 }, (_, idx) => ({
      id: idx,
      angle: (idx * 13 + (idx % 3) * 6) * (Math.PI / 180),
      distance: 64 + (idx % 5) * 24,
      size: 4 + (idx % 4) * 2.4,
      color: palette[idx % palette.length],
      delay: (idx % 6) * 0.024,
    }));
  }, []);

  const isInteracting = phase !== 'idle';

  return (
    <div className="relative flex items-center justify-center">
      {/* Warm Candlelight Halo Behind Seal */}
      <motion.div
        aria-hidden="true"
        animate={
          phase === 'pressed'
            ? { scale: 1.45, opacity: 0.95 }
            : phase === 'cracking'
              ? { scale: 1.7, opacity: 0.7 }
              : phase === 'dissolved'
                ? { scale: 1.9, opacity: 0 }
                : { scale: [1, 1.07, 1], opacity: [0.42, 0.7, 0.42] }
        }
        transition={
          phase === 'idle'
            ? { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.55, ease: 'easeOut' }
        }
        className="pointer-events-none absolute h-44 w-44 rounded-full blur-2xl sm:h-48 sm:w-48"
        style={{
          background:
            'radial-gradient(circle, rgba(212,144,158,0.68) 0%, rgba(232,198,162,0.45) 45%, rgba(246,220,224,0) 75%)',
        }}
      />

      {/* Stage 2: Wax Fracture Embers */}
      {(phase === 'cracking' || phase === 'dissolved') &&
        embers.map((ember) => (
          <motion.span
            key={ember.id}
            aria-hidden="true"
            initial={{ x: 0, y: 0, scale: 1, opacity: 0.95 }}
            animate={{
              x: Math.cos(ember.angle) * ember.distance,
              y: Math.sin(ember.angle) * ember.distance - 18,
              scale: 0.15,
              opacity: 0,
            }}
            transition={{
              duration: 0.88,
              delay: ember.delay,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pointer-events-none absolute z-30 rounded-full"
            style={{
              width: ember.size,
              height: ember.size,
              backgroundColor: ember.color,
              boxShadow: '0 0 8px rgba(231, 200, 164, 0.5)',
            }}
          />
        ))}

      {/* Photorealistic Sculpted Burgundy Wax Seal Button */}
      <motion.button
        type="button"
        onClick={onPress}
        disabled={isInteracting}
        aria-label={ariaLabel}
        whileHover={phase === 'idle' ? { scale: 1.05, y: -2 } : undefined}
        whileTap={phase === 'idle' ? { scale: 0.94 } : undefined}
        animate={
          phase === 'pressed'
            ? { scale: 0.91, y: 1 }
            : phase === 'cracking'
              ? { scale: 1.07, opacity: 0.2, filter: 'blur(3px)' }
              : phase === 'dissolved'
                ? { scale: 1.16, opacity: 0 }
                : { scale: 1, opacity: 1 }
        }
        transition={{ duration: phase === 'cracking' ? 0.52 : 0.25, ease: 'easeOut' }}
        className="group relative z-20 flex h-36 w-36 cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8D394E]/60 sm:h-40 sm:w-40"
      >
        <CutoutImage
          src={waxSealImg}
          alt="Burgundy wax seal engraved with the letter R"
          threshold={236}
          className="h-full w-full object-contain transition-all duration-300"
          style={{
            filter:
              'drop-shadow(0 14px 20px rgba(48, 6, 16, 0.45)) drop-shadow(0 4px 6px rgba(48, 6, 16, 0.25))',
          }}
        />

        {/* Subtle Specular Hover Sheen */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-transparent via-white/0 to-white/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Stage 2: Gold-Rose Fracture Lines Overlay */}
        {(phase === 'cracking' || phase === 'dissolved') && (
          <svg
            viewBox="0 0 220 220"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <g stroke="#FCE3C8" strokeWidth="2.1" strokeLinecap="round" opacity="0.95">
              <motion.path
                d="M110 110 L74 52 L50 32"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.26 }}
              />
              <motion.path
                d="M110 110 L160 72 L192 58"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.26, delay: 0.04 }}
              />
              <motion.path
                d="M110 110 L134 164 L148 196"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.26, delay: 0.06 }}
              />
              <motion.path
                d="M110 110 L58 138 L24 152"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.26, delay: 0.05 }}
              />
            </g>
          </svg>
        )}
      </motion.button>
    </div>
  );
};
