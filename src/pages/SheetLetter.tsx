import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { PressedFlowerSprig } from '../components/PressedFlorals';
import { PAGE_LETTER } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface SheetLetterProps {
  onNextSheet: () => void;
}

export const SheetLetter: React.FC<SheetLetterProps> = ({ onNextSheet }) => {
  const reducedMotion = useReducedMotion();
  const intervalRef = useRef<number | null>(null);

  const allBlocks = useMemo(
    () => [...PAGE_LETTER.paragraphs, PAGE_LETTER.signature],
    []
  );

  const totalChars = useMemo(
    () => allBlocks.reduce((acc, text) => acc + text.length, 0),
    [allBlocks]
  );

  const [revealedChars, setRevealedChars] = useState<number>(
    reducedMotion ? totalChars : 0
  );

  const startWriting = () => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
    }
    intervalRef.current = window.setInterval(() => {
      setRevealedChars((prev) => {
        if (prev >= totalChars) {
          if (intervalRef.current) {
            window.clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
          return totalChars;
        }
        return prev + 2;
      });
    }, 26);
  };

  useEffect(() => {
    if (reducedMotion) {
      setRevealedChars(totalChars);
      return;
    }

    const startTimer = window.setTimeout(() => {
      startWriting();
    }, 360);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, [reducedMotion, totalChars]);

  const isComplete = revealedChars >= totalChars;

  const handleRevealAll = () => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setRevealedChars(totalChars);
  };

  const handleReplay = () => {
    setRevealedChars(0);
    startWriting();
  };

  let runningOffset = 0;

  return (
    <article className="relative mx-auto flex w-full max-w-2xl flex-1 flex-col justify-between py-6 sm:py-10">
      {/* Subtle Horizontal Tri-Fold Creases Carried Over from the Sealed Cover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 top-[34%] h-[2px] sm:-inset-x-14"
      >
        <div className="paper-crease-line h-full w-full" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 top-[68%] h-[2px] sm:-inset-x-14"
      >
        <div className="paper-crease-line h-full w-full opacity-75" />
      </div>

      {/* Pressed Botanical Sprig Resting in the Upper-Right Margin */}
      <PressedFlowerSprig className="absolute -right-4 top-0 z-10 h-36 w-28 rotate-[16deg] opacity-85 sm:-right-2 sm:top-2 sm:h-44 sm:w-36" />

      <div className="relative z-20">
        {/* Stationery Letterhead */}
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#D8B4BE]/55 pb-4 pr-16 sm:pr-24">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#8E5664]">
              {PAGE_LETTER.dateLine}
            </p>
            <h2 className="letterpress-ink mt-1 font-calligraphy text-4xl text-[#541626] sm:text-5xl">
              {PAGE_LETTER.sheetTitle}
            </h2>
          </div>

          <div className="pb-1">
            {!isComplete ? (
              <button
                type="button"
                onClick={handleRevealAll}
                className="font-serif-editorial text-xs italic tracking-wide text-[#7C4B58] underline decoration-[#C78291]/60 underline-offset-4 hover:text-[#441320]"
              >
                Reveal full letter
              </button>
            ) : (
              <button
                type="button"
                onClick={handleReplay}
                className="font-serif-editorial text-xs italic tracking-wide text-[#7C4B58] underline decoration-[#C78291]/60 underline-offset-4 hover:text-[#441320]"
              >
                Replay handwriting
              </button>
            )}
          </div>
        </div>

        {/* Letter Body on Subtle Hand-Ruled Cotton Stationery */}
        <div className="ruled-stationery mt-6 space-y-5 py-2 sm:mt-8 sm:space-y-6">
          {PAGE_LETTER.paragraphs.map((paragraph, idx) => {
            const start = runningOffset;
            const end = start + paragraph.length;
            runningOffset = end;

            const visibleCount = Math.max(
              0,
              Math.min(paragraph.length, revealedChars - start)
            );
            const visibleText = paragraph.slice(0, visibleCount);
            const isWritingHere =
              !isComplete && revealedChars >= start && revealedChars < end;

            return (
              <div key={idx}>
                <p
                  className={`font-handwriting leading-[1.62] text-[#441320] ${
                    idx === 0
                      ? 'text-[1.9rem] font-semibold text-[#5E1A2D] sm:text-[2.15rem]'
                      : 'text-[1.45rem] sm:text-[1.68rem]'
                  }`}
                >
                  <span>{visibleText}</span>
                  {isWritingHere && (
                    <span className="ml-0.5 inline-block h-5 w-[1.5px] animate-pulse bg-[#8D394E] align-middle" />
                  )}
                </p>

                {/* Hand-drawn Ink Flourish Beneath Salutation */}
                {idx === 0 && visibleCount > 0 && (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 180 14"
                    fill="none"
                    className="mt-0.5 h-3 w-28 text-[#9E596B]/65"
                  >
                    <motion.path
                      d="M2 8 C38 2 68 12 118 6 C140 3 162 7 176 4"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.7 }}
                    />
                  </svg>
                )}
              </div>
            );
          })}

          {/* Handwritten Calligraphy Signature */}
          {(() => {
            const sigStart = runningOffset;
            const visibleCount = Math.max(
              0,
              Math.min(PAGE_LETTER.signature.length, revealedChars - sigStart)
            );
            const visibleSig = PAGE_LETTER.signature.slice(0, visibleCount);

            return (
              <div className="pt-4 text-right">
                <p className="font-handwriting text-[1.8rem] font-semibold text-[#66192F] sm:text-[2.05rem]">
                  {visibleSig}
                </p>
              </div>
            );
          })()}
        </div>
      </div>

      {/* Tactile Curled Page Corner Turn Control */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isComplete ? 1 : 0.55 }}
        transition={{ duration: 0.6 }}
        className="relative z-20 mt-10 flex items-center justify-end"
      >
        <button
          type="button"
          onClick={onNextSheet}
          className="group relative inline-flex items-center gap-3 border border-[#D4B0BA]/70 bg-gradient-to-br from-[#FFFDFB]/85 to-[#F3DDE1]/85 px-5 py-2.5 pr-7 font-serif-editorial text-base italic tracking-wide text-[#5E1A2D] shadow-[0_8px_18px_rgba(84,22,38,0.09)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A75F70] hover:shadow-[0_12px_24px_rgba(84,22,38,0.14)]"
        >
          <span>{PAGE_LETTER.nextLabel}</span>
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
          {/* Subtle Paper Curl Dog-Ear Corner */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 h-3.5 w-3.5 bg-gradient-to-tl from-[#D5AAB4] via-[#F7E5E8] to-[#FFFDFB] shadow-[-1px_-1px_3px_rgba(84,22,38,0.15)] transition-all duration-300 group-hover:h-4.5 group-hover:w-4.5"
            style={{ clipPath: 'polygon(100% 0, 0 100%, 100% 100%)' }}
          />
        </button>
      </motion.div>
    </article>
  );
};
