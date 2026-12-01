import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { BirthdayCake3D } from '../components/BirthdayCake3D';
import { PressedFlowerSprig } from '../components/PressedFlorals';
import { PAGE_CELEBRATION } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface SheetCelebrationProps {
  onNextSheet: () => void;
}

export const SheetCelebration: React.FC<SheetCelebrationProps> = ({
  onNextSheet,
}) => {
  const [wished, setWished] = useState(false);
  const reducedMotion = useReducedMotion();

  const handleMakeWish = () => {
    if (wished) return;
    setWished(true);
    const delay = reducedMotion ? 500 : 2300;
    window.setTimeout(() => {
      onNextSheet();
    }, delay);
  };

  return (
    <article className="relative mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-between py-6 text-center sm:py-10">
      {/* Subtle Paper Fold Creases */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 top-[38%] h-[2px] sm:-inset-x-14"
      >
        <div className="paper-crease-line h-full w-full opacity-75" />
      </div>

      {/* Delicate Pressed Floral Sprig in Top-Left Margin */}
      <PressedFlowerSprig className="absolute -left-6 top-0 z-10 h-36 w-28 -rotate-[18deg] opacity-75 sm:-left-2 sm:top-2 sm:h-40 sm:w-32" />

      <div className="relative z-20 flex w-full flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="text-[10px] font-medium uppercase tracking-[0.32em] text-[#8E5664]"
        >
          {PAGE_CELEBRATION.eyebrow}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12 }}
          className="letterpress-ink mt-3 font-serif-editorial text-4xl font-medium leading-[1.12] text-[#441320] sm:text-5xl"
        >
          {PAGE_CELEBRATION.heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.28 }}
          className="mt-3 max-w-md font-serif-editorial text-base italic leading-relaxed text-[#7C4B58] sm:text-lg"
        >
          {PAGE_CELEBRATION.subheading}
        </motion.p>

        {/* Botanical Engraved Oval Vignette Framing the Cake on Parchment */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="relative my-5 flex w-full max-w-[360px] items-center justify-center rounded-[50%] border border-[#D4B0BA]/45 bg-gradient-to-b from-[#FFFDFB]/55 via-[#FAF0EE]/35 to-[#F4DFDC]/55 px-4 py-3 shadow-[inset_0_0_28px_rgba(200,132,146,0.12)]"
        >
          {/* Warm Candlelight Reflection Pool on the Paper Beneath the Stand */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 h-10 w-52 rounded-full blur-xl transition-opacity duration-700"
            style={{
              background: wished
                ? 'radial-gradient(circle, rgba(255,214,158,0.55) 0%, transparent 75%)'
                : 'radial-gradient(circle, rgba(246,198,154,0.38) 0%, transparent 75%)',
            }}
          />
          <BirthdayCake3D wished={wished} />
        </motion.div>

        {/* Scalloped Vellum Ribbon Wish Trigger */}
        <div className="mt-2 flex min-h-[82px] flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            {!wished ? (
              <motion.button
                key="wish-trigger"
                type="button"
                onClick={handleMakeWish}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4 }}
                className="group relative inline-flex items-center gap-3 overflow-hidden border border-[#DFC0A6]/75 bg-gradient-to-b from-[#8A2942] via-[#741C33] to-[#561123] px-9 py-3 font-serif-editorial text-base italic tracking-wider text-[#FFF8F6] shadow-[0_12px_28px_rgba(84,22,38,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(84,22,38,0.34)]"
              >
                <span className="absolute inset-x-1.5 inset-y-1 border border-[#F5DFC2]/25 pointer-events-none" />
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                <Sparkles className="h-4 w-4 text-[#F8DFBE]" />
                <span>{PAGE_CELEBRATION.ctaLabel}</span>
              </motion.button>
            ) : (
              <motion.div
                key="wish-blessing"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65 }}
                className="space-y-3"
              >
                <p className="font-handwriting text-2xl text-[#66192F] sm:text-3xl">
                  “{PAGE_CELEBRATION.wishedMessage}”
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Tactile Curled Corner Turn Control */}
      <div className="relative z-20 mt-6 flex w-full justify-end">
        <button
          type="button"
          onClick={onNextSheet}
          className="group relative inline-flex items-center gap-3 border border-[#D4B0BA]/70 bg-gradient-to-br from-[#FFFDFB]/85 to-[#F3DDE1]/85 px-5 py-2.5 pr-7 font-serif-editorial text-base italic tracking-wide text-[#5E1A2D] shadow-[0_8px_18px_rgba(84,22,38,0.09)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A75F70] hover:shadow-[0_12px_24px_rgba(84,22,38,0.14)]"
        >
          <span>{PAGE_CELEBRATION.nextLabel}</span>
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 h-3.5 w-3.5 bg-gradient-to-tl from-[#D5AAB4] via-[#F7E5E8] to-[#FFFDFB] shadow-[-1px_-1px_3px_rgba(84,22,38,0.15)] transition-all duration-300 group-hover:h-4.5 group-hover:w-4.5"
            style={{ clipPath: 'polygon(100% 0, 0 100%, 100% 100%)' }}
          />
        </button>
      </div>
    </article>
  );
};
