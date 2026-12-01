import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import paperCottonImg from '../assets/images/paper-cotton.jpg';
import waxSealImg from '../assets/images/wax-seal-r.jpg';
import { CutoutImage } from '../components/CutoutImage';
import { PAGE_FEELINGS } from '../data/content';

interface SheetFeelingsProps {
  onNextSheet: () => void;
}

export const SheetFeelings: React.FC<SheetFeelingsProps> = ({ onNextSheet }) => {
  const [openedIds, setOpenedIds] = useState<string[]>([]);

  const toggleNote = (id: string) => {
    setOpenedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <article className="relative mx-auto flex w-full max-w-2xl flex-1 flex-col justify-between py-6 sm:py-10">
      {/* Horizontal Paper Fold Crease */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 top-[45%] h-[2px] sm:-inset-x-14"
      >
        <div className="paper-crease-line h-full w-full opacity-75" />
      </div>

      <div className="relative z-20">
        {/* Heading */}
        <div className="border-b border-[#D8B4BE]/55 pb-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="text-[10px] font-medium uppercase tracking-[0.32em] text-[#8E5664]"
          >
            {PAGE_FEELINGS.eyebrow}
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12 }}
            className="letterpress-ink mt-3 font-serif-editorial text-4xl font-medium leading-[1.12] text-[#441320] sm:text-5xl"
          >
            {PAGE_FEELINGS.heading}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.25 }}
            className="mt-3 font-serif-editorial text-base italic text-[#7C4B58]"
          >
            {PAGE_FEELINGS.instruction}
          </motion.p>
        </div>

        {/* Physical Folded Vellum Slips Pinned onto the Stationery */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {PAGE_FEELINGS.notes.map((note, idx) => {
            const isOpen = openedIds.includes(note.id);
            const subtleTilt =
              idx % 2 === 0 ? '-rotate-[0.65deg]' : 'rotate-[0.65deg]';

            return (
              <motion.button
                key={note.id}
                type="button"
                onClick={() => toggleNote(note.id)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: idx * 0.07 }}
                aria-expanded={isOpen}
                style={{
                  backgroundImage: `url(${paperCottonImg})`,
                  backgroundSize: '360px 360px',
                }}
                className={`group relative flex min-h-[178px] flex-col justify-between border px-6 py-5 text-left transition-all duration-500 ${
                  isOpen
                    ? 'rotate-0 border-[#BA7685]/75 bg-[#FFFDF9]/92 shadow-[0_18px_36px_rgba(84,22,38,0.14)]'
                    : `${subtleTilt} border-[#D6B2BC]/80 bg-[#FAF0EE]/90 shadow-[0_10px_22px_rgba(84,22,38,0.08)] hover:rotate-0 hover:border-[#A75F70]/75`
                }`}
              >
                {/* Photorealistic Mini Wax Seal Pin at Top Center */}
                <span
                  aria-hidden="true"
                  className={`absolute -top-3.5 left-1/2 h-7 w-7 -translate-x-1/2 transition-transform duration-300 ${
                    isOpen ? 'scale-110' : 'scale-100'
                  }`}
                >
                  <CutoutImage
                    src={waxSealImg}
                    alt=""
                    threshold={236}
                    className="h-full w-full object-contain"
                    style={{
                      filter: 'drop-shadow(0 3px 5px rgba(56, 10, 22, 0.35))',
                    }}
                  />
                </span>

                {/* Folded Paper Top-Right Dog-Ear Flap */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute right-0 top-0 transition-all duration-300 ${
                    isOpen ? 'h-4 w-4 opacity-50' : 'h-6 w-6 opacity-90'
                  }`}
                  style={{
                    background:
                      'linear-gradient(225deg, #EAD1D6 48%, #FFFFFF 52%, #DFC0C7 100%)',
                    clipPath: 'polygon(0 0, 100% 100%, 0 100%)',
                    boxShadow: '-1px 1px 4px rgba(84,22,38,0.12)',
                  }}
                />

                <div className="flex items-center justify-between pr-4 text-[10px] uppercase tracking-[0.24em] text-[#8E5664]">
                  <span className="font-serif-editorial text-xs italic lowercase">
                    ({note.numeral})
                  </span>
                  <span>{isOpen ? 'Refold' : note.teaser}</span>
                </div>

                <div className="my-2">
                  <h3 className="letterpress-ink font-serif-editorial text-2xl font-medium text-[#441320]">
                    {note.label}
                  </h3>

                  <AnimatePresence mode="wait">
                    {isOpen ? (
                      <motion.p
                        key="open"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="mt-2.5 font-handwriting text-[1.4rem] leading-snug text-[#5A1B2C]"
                      >
                        {note.message}
                      </motion.p>
                    ) : (
                      <motion.p
                        key="closed"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.65 }}
                        exit={{ opacity: 0 }}
                        className="mt-2 font-serif-editorial text-sm italic text-[#7C4B58]"
                      >
                        Folded softly beneath wax…
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div className="h-px w-12 bg-gradient-to-r from-[#C78291]/75 to-transparent" />
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Tactile Curled Page Corner Turn Control */}
      <div className="relative z-20 mt-10 flex justify-end">
        <button
          type="button"
          onClick={onNextSheet}
          className="group relative inline-flex items-center gap-3 border border-[#D4B0BA]/70 bg-gradient-to-br from-[#FFFDFB]/85 to-[#F3DDE1]/85 px-5 py-2.5 pr-7 font-serif-editorial text-base italic tracking-wide text-[#5E1A2D] shadow-[0_8px_18px_rgba(84,22,38,0.09)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A75F70] hover:shadow-[0_12px_24px_rgba(84,22,38,0.14)]"
        >
          <span>{PAGE_FEELINGS.nextLabel}</span>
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
