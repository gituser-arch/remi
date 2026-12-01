import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import paperCottonImg from '../assets/images/paper-cotton.jpg';
import { SEALED_COVER } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PhysicalStationerySheet } from './PhysicalStationerySheet';
import { BlindEmbossCrest, PressedFlowerSprig } from './PressedFlorals';
import { SilkRibbon } from './SilkRibbon';
import { StationeryOrnament } from './StationeryOrnament';
import { SealPhase, WaxSeal } from './WaxSeal';

interface SealedLetterCoverProps {
  onOpenComplete: () => void;
  onFirstInteract: () => void;
}

export const SealedLetterCover: React.FC<SealedLetterCoverProps> = ({
  onOpenComplete,
  onFirstInteract,
}) => {
  const [sealPhase, setSealPhase] = useState<SealPhase>('idle');
  const [isUnfolding, setIsUnfolding] = useState(false);

  const upperFlapRef = useRef<HTMLDivElement | null>(null);
  const lowerSheetRef = useRef<HTMLDivElement | null>(null);
  const innerRevealRef = useRef<HTMLDivElement | null>(null);
  const coverShellRef = useRef<HTMLDivElement | null>(null);

  const reducedMotion = useReducedMotion();

  const handlePressSeal = () => {
    if (sealPhase !== 'idle') return;

    onFirstInteract();

    if (reducedMotion) {
      setSealPhase('dissolved');
      window.setTimeout(() => {
        onOpenComplete();
      }, 240);
      return;
    }

    setSealPhase('pressed');

    window.setTimeout(() => {
      setSealPhase('cracking');
    }, 260);

    window.setTimeout(() => {
      setSealPhase('dissolved');
      setIsUnfolding(true);

      const tl = gsap.timeline({
        onComplete: () => {
          onOpenComplete();
        },
      });

      if (upperFlapRef.current) {
        tl.to(
          upperFlapRef.current,
          {
            rotateX: 118,
            y: -30,
            opacity: 0,
            duration: 0.94,
            ease: 'power3.inOut',
            transformOrigin: 'top center',
          },
          0
        );
      }

      if (lowerSheetRef.current) {
        tl.to(
          lowerSheetRef.current,
          {
            rotateX: -12,
            scale: 1.03,
            opacity: 0,
            duration: 0.94,
            ease: 'power3.inOut',
            transformOrigin: 'center top',
          },
          0.08
        );
      }

      if (innerRevealRef.current) {
        tl.fromTo(
          innerRevealRef.current,
          { opacity: 0, scale: 0.96 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.82,
            ease: 'power2.out',
          },
          0.2
        );
      }

      if (coverShellRef.current) {
        tl.to(
          coverShellRef.current,
          {
            scale: 1.015,
            duration: 0.55,
            ease: 'power2.out',
          },
          0.45
        );
      }
    }, 700);
  };

  const ribbonParted = sealPhase === 'cracking' || sealPhase === 'dissolved';

  return (
    <div
      ref={coverShellRef}
      className="relative mx-auto flex w-full max-w-[940px] flex-1 flex-col items-stretch justify-center"
      style={{ perspective: '1800px' }}
    >
      {/* Inner Warm Ivory Stationery Revealed Beneath Unfolding Flap */}
      <div
        ref={innerRevealRef}
        aria-hidden="true"
        className={`parchment-ivory sheet-shadow pointer-events-none absolute inset-0 rounded-[2px] opacity-0 ${
          isUnfolding ? '' : 'hidden'
        }`}
      >
        <div
          className="absolute inset-0 bg-repeat opacity-38 mix-blend-multiply"
          style={{
            backgroundImage: `url(${paperCottonImg})`,
            backgroundSize: '460px 460px',
          }}
        />
        <StationeryOrnament variant="ivory" />
      </div>

      {/* Physical Stacked Cotton Stationery Cover */}
      <PhysicalStationerySheet variant="sealed">
        <StationeryOrnament variant="sealed" />

        {/* Subtle Inner Side-Fold Seam Shading on Lower Half */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 top-1/2 z-10 overflow-hidden"
        >
          <div className="absolute inset-y-0 left-6 w-px bg-gradient-to-b from-[#9A4E61]/18 via-[#9A4E61]/10 to-transparent sm:left-12" />
          <div className="absolute inset-y-0 right-6 w-px bg-gradient-to-b from-[#9A4E61]/18 via-[#9A4E61]/10 to-transparent sm:right-12" />
        </div>

        {/* Blind-Embossed Botanical Crest */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
        >
          <BlindEmbossCrest className="h-72 w-72 -translate-y-12 opacity-90 sm:h-96 sm:w-96" />
        </div>

        {/* Overlapping Cotton-Textured V-Shaped Upper Flap */}
        <div
          ref={upperFlapRef}
          className="relative z-20 flex flex-[1.08] flex-col items-center justify-end px-6 pb-12 pt-12 text-center sm:px-14 sm:pb-14 sm:pt-14"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* V-Flap Paper Silhouette with Real Cotton Texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-[112%] w-full"
            style={{ filter: 'drop-shadow(0 14px 16px rgba(84,22,38,0.18))' }}
          >
            <div
              className="h-full w-full"
              style={{
                clipPath:
                  'polygon(0 0, 100% 0, 100% 66%, 54% 92%, 50% 94%, 46% 92%, 0 66%)',
                background:
                  'linear-gradient(155deg, #FCEEF0 0%, #F5D7DD 58%, #EBC2CB 100%)',
              }}
            >
              <div
                className="h-full w-full bg-repeat opacity-48 mix-blend-multiply"
                style={{
                  backgroundImage: `url(${paperCottonImg})`,
                  backgroundSize: '460px 460px',
                }}
              />
            </div>
          </div>

          {/* Real Pressed Botanical Sprig Resting Beside the Flap */}
          <motion.div
            animate={
              ribbonParted
                ? { opacity: 0, x: -28, rotate: -22 }
                : { opacity: 0.96, x: 0, rotate: -14 }
            }
            transition={{ duration: 0.65 }}
            className="pointer-events-none absolute -bottom-14 left-1 z-20 sm:left-10"
          >
            <PressedFlowerSprig className="h-44 w-36 sm:h-56 sm:w-44" />
          </motion.div>

          {/* Letterpress Typography on the Upper Flap */}
          <div className="relative z-20 flex flex-col items-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.15 }}
              className="letterpress-ink text-[11px] font-medium uppercase tracking-[0.34em] text-[#7A3B4C] sm:text-xs"
            >
              {SEALED_COVER.smallHeading}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="letterpress-ink mt-4 font-serif-editorial text-[2.55rem] font-medium leading-[1.1] tracking-tight text-[#461321] sm:text-6xl"
            >
              {SEALED_COVER.mainHeading}
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.6 }}
              className="mt-5 flex items-center gap-3"
            >
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#9E596B]/65" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#8D394E]/60" />
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#9E596B]/65" />
            </motion.div>
          </div>
        </div>

        {/* Silk Chiffon Ribbon Wrapped Across Center Fold */}
        <SilkRibbon parted={ribbonParted} />

        {/* Center Photorealistic Wax Seal */}
        <div className="relative z-30 -my-10 flex flex-col items-center justify-center sm:-my-12">
          <WaxSeal
            phase={sealPhase}
            onPress={handlePressSeal}
            ariaLabel="Break the wax seal and open Remi's birthday letter"
          />
        </div>

        {/* Lower Folded Stationery Half */}
        <div
          ref={lowerSheetRef}
          className="relative z-20 flex flex-1 flex-col items-center justify-between px-6 pb-10 pt-16 text-center sm:px-14 sm:pb-14 sm:pt-20"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: sealPhase === 'idle' ? 0.72 : 0 }}
            transition={{ duration: 0.6, delay: sealPhase === 'idle' ? 1 : 0 }}
            className="text-[10px] uppercase tracking-[0.28em] text-[#7A3B4C]"
          >
            {SEALED_COVER.sealHint}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8 }}
            className="letterpress-ink mt-auto pb-1 font-serif-editorial text-xl italic tracking-wide text-[#5C2030] sm:text-2xl"
          >
            {SEALED_COVER.bottomLine}
          </motion.p>
        </div>
      </PhysicalStationerySheet>
    </div>
  );
};
