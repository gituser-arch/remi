import React from 'react';
import { motion } from 'framer-motion';
import cakeWatercolorImg from '../assets/images/cake-watercolor.jpg';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { CutoutImage } from './CutoutImage';

interface BirthdayCake3DProps {
  wished: boolean;
}

// Flame tip anchor positions aligned with the 4 taper candles in cake-watercolor.jpg
const FLAME_ANCHORS = [
  { left: '41.4%', top: '12.5%', delay: 0 },
  { left: '46.8%', top: '10.6%', delay: 0.35 },
  { left: '53.0%', top: '12.0%', delay: 0.18 },
  { left: '58.3%', top: '13.4%', delay: 0.5 },
];

export const BirthdayCake3D: React.FC<BirthdayCake3DProps> = ({ wished }) => {
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative mx-auto flex h-[320px] w-full max-w-[300px] select-none items-center justify-center sm:h-[360px] sm:max-w-[340px]">
      {/* Warm Candlelight Glow Behind Taper Candles */}
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                scale: wished ? [1, 1.4, 1.15] : [1, 1.07, 1],
                opacity: wished ? [0.75, 1, 0.25] : [0.45, 0.72, 0.45],
              }
        }
        transition={{
          duration: wished ? 1.8 : 3.4,
          repeat: wished ? 0 : Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute top-2 h-40 w-56 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255,214,158,0.68) 0%, rgba(235,168,180,0.34) 48%, rgba(253,249,246,0) 75%)',
        }}
      />

      {/* Rising Golden Wish Sparkles */}
      {wished &&
        !reducedMotion &&
        Array.from({ length: 16 }).map((_, i) => (
          <motion.span
            key={i}
            initial={{
              opacity: 0,
              y: 35,
              x: (i - 7.5) * 12,
              scale: 0.4,
            }}
            animate={{
              opacity: [0, 1, 0],
              y: -150 - (i % 4) * 35,
              x: (i - 7.5) * 18 + (i % 2 === 0 ? 12 : -12),
              scale: [0.4, 1.25, 0.3],
            }}
            transition={{
              duration: 1.9 + (i % 3) * 0.35,
              delay: (i % 5) * 0.08,
              ease: 'easeOut',
            }}
            className="pointer-events-none absolute top-14 z-30 h-2 w-2 rounded-full bg-[#FFE2A8] shadow-[0_0_10px_#FFD082]"
          />
        ))}

      {/* Editorial Watercolor Cake Printed Seamlessly Onto Stationery */}
      <div className="relative h-full w-full">
        <CutoutImage
          src={cakeWatercolorImg}
          alt="Watercolor two-tier blush-pink and ivory birthday cake with fresh garden roses and lit taper candles"
          threshold={238}
          className="h-full w-full object-contain mix-blend-multiply"
          style={{
            filter: 'drop-shadow(0 12px 18px rgba(72, 20, 34, 0.14))',
          }}
        />

        {/* Animated Candlelight Glow & Wish Extinguish Overlay */}
        {FLAME_ANCHORS.map((anchor, idx) => (
          <div
            key={idx}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: anchor.left, top: anchor.top }}
          >
            <motion.div
              animate={
                wished
                  ? {
                      scale: [1, 1.8, 0],
                      opacity: [0.95, 1, 0],
                      y: [0, -8, -16],
                    }
                  : reducedMotion
                    ? { opacity: 0.6 }
                    : {
                        scale: [0.92, 1.15, 0.96],
                        opacity: [0.6, 0.95, 0.65],
                      }
              }
              transition={{
                duration: wished ? 0.9 : 2.1,
                delay: wished ? 0 : anchor.delay,
                repeat: wished ? 0 : Infinity,
                ease: 'easeInOut',
              }}
              className="h-7 w-7 rounded-full blur-[5px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,244,196,0.95) 0%, rgba(255,190,88,0.65) 45%, rgba(255,160,64,0) 75%)',
              }}
            />

            {/* Soft silver-gold smoke wisp after wish */}
            {wished && (
              <motion.div
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: [0, 0.65, 0], y: -28 }}
                transition={{ duration: 1.7, delay: 0.35 }}
                className="mx-auto -mt-4 h-6 w-1 rounded-full bg-gradient-to-t from-[#D4B8A8] to-transparent blur-[1px]"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
