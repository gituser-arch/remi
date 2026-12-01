import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BlindEmbossCrest } from '../components/PressedFlorals';
import { PAGE_FINALE } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface SheetFinaleProps {
  onReseal: () => void;
}

export const SheetFinale: React.FC<SheetFinaleProps> = ({ onReseal }) => {
  const reducedMotion = useReducedMotion();
  const [fadedOut, setFadedOut] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);

  const sentenceChars = PAGE_FINALE.exactSentence.length;
  const [revealedChars, setRevealedChars] = useState(
    reducedMotion ? sentenceChars : 0
  );

  useEffect(() => {
    setFadedOut(false);
    if (reducedMotion) {
      setRevealedChars(sentenceChars);
      return;
    }

    setRevealedChars(0);
    let intervalId: number | null = null;
    const startDelay = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setRevealedChars((prev) => {
          if (prev >= sentenceChars) {
            if (intervalId) window.clearInterval(intervalId);
            return sentenceChars;
          }
          return prev + 1;
        });
      }, 42);
    }, 550);

    return () => {
      window.clearTimeout(startDelay);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [cycleKey, reducedMotion, sentenceChars]);

  const sentenceComplete = revealedChars >= sentenceChars;

  useEffect(() => {
    if (reducedMotion || !sentenceComplete) return;

    const fadeTimer = window.setTimeout(() => {
      setFadedOut(true);
    }, 6800);

    return () => window.clearTimeout(fadeTimer);
  }, [sentenceComplete, reducedMotion, cycleKey]);

  return (
    <article className="relative mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center py-10 text-center text-[#FCECEE]">
      {/* Faint Gold-Rose Embossed Crest Watermark Behind Heart Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25 mix-blend-screen"
      >
        <BlindEmbossCrest className="h-80 w-80 sm:h-96 sm:w-96" />
      </div>

      {/* Warm Candlelit Heart Halo Behind Parchment Ink */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <motion.div
          animate={
            reducedMotion
              ? undefined
              : { scale: [1, 1.09, 1], opacity: [0.45, 0.76, 0.45] }
          }
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative flex items-center justify-center"
        >
          <div
            className="h-72 w-72 rounded-full blur-[85px] sm:h-96 sm:w-96"
            style={{
              background:
                'radial-gradient(circle, rgba(232,126,154,0.48) 0%, rgba(142,40,70,0.22) 55%, rgba(42,10,20,0) 75%)',
            }}
          />
          <svg
            viewBox="0 0 200 185"
            className="absolute h-56 w-56 opacity-40 blur-[1.5px] sm:h-68 sm:w-68"
            fill="none"
          >
            <path
              d="M100 168 C100 168 22 118 22 62 C22 33 44 16 68 16 C84 16 95 25 100 35 C105 25 116 16 132 16 C156 16 178 33 178 62 C178 118 100 168 100 168 Z"
              fill="rgba(255,204,218,0.22)"
              stroke="rgba(255,214,224,0.48)"
              strokeWidth="1.2"
            />
          </svg>
        </motion.div>
      </div>

      <AnimatePresence mode="wait">
        {!fadedOut ? (
          <motion.div
            key={`finale-${cycleKey}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: 'blur(6px)' }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
            className="relative z-10 flex flex-col items-center px-2"
          >
            <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#F2B8C6]/85">
              {PAGE_FINALE.eyebrow}
            </p>

            {/* Exact Verbatim Final Sentence with Slow Handwritten Reveal */}
            <h2 className="mt-8 min-h-[120px] font-serif-editorial text-3xl font-medium italic leading-[1.35] tracking-wide text-[#FFF7F8] drop-shadow-[0_4px_20px_rgba(255,190,206,0.24)] sm:text-5xl">
              “{PAGE_FINALE.exactSentence.slice(0, revealedChars)}
              {!sentenceComplete ? (
                <span className="ml-0.5 inline-block h-7 w-[1.5px] animate-pulse bg-[#F2B8C6] align-middle" />
              ) : (
                '”'
              )}
            </h2>

            {/* Delicate Gold-Rose Divider + Greeting + Signature */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{
                opacity: sentenceComplete ? 1 : 0,
                y: sentenceComplete ? 0 : 12,
              }}
              transition={{ duration: 1.1, delay: 0.35 }}
              className="flex flex-col items-center"
            >
              <div className="my-7 flex items-center gap-3">
                <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#F2B8C6]/65" />
                <span className="text-xs text-[#F2B8C6]/80">❦</span>
                <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#F2B8C6]/65" />
              </div>

              <p className="font-serif-editorial text-2xl tracking-wide text-[#FADDE2] sm:text-3xl">
                {PAGE_FINALE.greeting}
              </p>

              <div className="mt-7 space-y-1">
                <p className="text-xs uppercase tracking-[0.26em] text-[#F2C3CD]/85">
                  {PAGE_FINALE.closingLine1}
                </p>
                <p className="font-calligraphy text-4xl text-[#FFF5F6] sm:text-5xl">
                  {PAGE_FINALE.closingLine2}
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="afterglow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.6 }}
            className="relative z-10 flex flex-col items-center"
          >
            <p className="font-serif-editorial text-2xl italic tracking-wide text-[#F7CFD7]/90 sm:text-3xl">
              Happy Birthday, Remi.
            </p>
            <p className="mt-2 font-calligraphy text-4xl text-[#F2B8C6]">
              {PAGE_FINALE.closingLine2}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
              <button
                type="button"
                onClick={() => setCycleKey((k) => k + 1)}
                className="border-b border-[#F2B8C6]/50 pb-1 font-serif-editorial text-sm italic tracking-wide text-[#FCECEE] transition-colors hover:border-white hover:text-white"
              >
                {PAGE_FINALE.replayLabel}
              </button>
              <button
                type="button"
                onClick={onReseal}
                className="border-b border-[#F2B8C6]/50 pb-1 font-serif-editorial text-sm italic tracking-wide text-[#FCECEE] transition-colors hover:border-white hover:text-white"
              >
                {PAGE_FINALE.resealLabel}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
};
