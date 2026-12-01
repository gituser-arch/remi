import React from 'react';
import { motion } from 'framer-motion';
import { ChapterIllustration } from '../components/ChapterIllustrations';
import { BlindEmbossCrest } from '../components/PressedFlorals';
import { PAGE_STORY } from '../data/content';

interface SheetStoryProps {
  onNextSheet: () => void;
}

export const SheetStory: React.FC<SheetStoryProps> = ({ onNextSheet }) => {
  return (
    <article className="relative mx-auto flex w-full max-w-2xl flex-1 flex-col justify-between py-6 sm:py-10">
      {/* Horizontal Paper Fold Creases */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 top-[33%] h-[2px] sm:-inset-x-14"
      >
        <div className="paper-crease-line h-full w-full opacity-75" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 top-[67%] h-[2px] sm:-inset-x-14"
      >
        <div className="paper-crease-line h-full w-full opacity-65" />
      </div>

      {/* Faint Blind-Embossed Watermark Behind Heading */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-4 z-0 -translate-x-1/2 opacity-50"
      >
        <BlindEmbossCrest className="h-44 w-44" />
      </div>

      <div className="relative z-20">
        {/* Editorial Heading */}
        <div className="border-b border-[#D8B4BE]/55 pb-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="text-[10px] font-medium uppercase tracking-[0.32em] text-[#8E5664]"
          >
            {PAGE_STORY.eyebrow}
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12 }}
            className="letterpress-ink mt-3 font-serif-editorial text-4xl font-medium leading-[1.12] text-[#441320] sm:text-5xl"
          >
            {PAGE_STORY.heading}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.25 }}
            className="mx-auto mt-3 max-w-lg font-serif-editorial text-base italic leading-relaxed text-[#7C4B58] sm:text-lg"
          >
            {PAGE_STORY.intro}
          </motion.p>
        </div>

        {/* Editorial Printed Chapters with Ornamental Botanical Dividers */}
        <div>
          {PAGE_STORY.chapters.map((chapter, idx) => {
            const firstChar = chapter.body.charAt(0);
            const restBody = chapter.body.slice(1);

            return (
              <React.Fragment key={chapter.number}>
                <motion.section
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: idx * 0.1 }}
                  className="grid grid-cols-1 items-center gap-4 py-8 sm:grid-cols-[158px_1fr] sm:gap-8"
                >
                  {/* Etched Botanical/Celestial Illustration */}
                  <div className="flex flex-col items-center justify-center rounded-full border border-[#DFC0C6]/40 bg-[#FFFDFB]/40 py-3">
                    <span className="font-serif-editorial text-[11px] uppercase tracking-[0.26em] text-[#9E596B]">
                      Chapter {chapter.number}
                    </span>
                    <div className="mt-1">
                      <ChapterIllustration motif={chapter.motif} />
                    </div>
                  </div>

                  {/* Literary Prose with Editorial Drop Cap */}
                  <div className="text-center sm:text-left">
                    <h3 className="letterpress-ink font-serif-editorial text-2xl font-medium text-[#441320] sm:text-3xl">
                      {chapter.number} — {chapter.title}
                    </h3>
                    <p className="mt-0.5 font-serif-editorial text-base italic text-[#8E5664]">
                      {chapter.subtitle}
                    </p>
                    <p className="mt-3 font-serif-editorial text-lg leading-relaxed text-[#501B29]">
                      <span className="float-none mr-1 font-calligraphy text-3xl leading-none text-[#7E243B] sm:float-left sm:mr-2 sm:mt-1 sm:text-4xl">
                        {firstChar}
                      </span>
                      {restBody}
                    </p>
                    <p className="mt-3 font-handwriting text-xl text-[#8D394E]">
                      ~ {chapter.accentNote}
                    </p>
                  </div>
                </motion.section>

                {idx < PAGE_STORY.chapters.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-center gap-3 py-1 text-[#B57282]/55"
                  >
                    <span className="h-px w-20 bg-gradient-to-r from-transparent to-[#C99BA6]/70" />
                    <span className="font-serif-editorial text-sm italic">❦</span>
                    <span className="h-px w-20 bg-gradient-to-l from-transparent to-[#C99BA6]/70" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Tactile Curled Page Corner Turn Control */}
      <div className="relative z-20 mt-8 flex justify-end">
        <button
          type="button"
          onClick={onNextSheet}
          className="group relative inline-flex items-center gap-3 border border-[#D4B0BA]/70 bg-gradient-to-br from-[#FFFDFB]/85 to-[#F3DDE1]/85 px-5 py-2.5 pr-7 font-serif-editorial text-base italic tracking-wide text-[#5E1A2D] shadow-[0_8px_18px_rgba(84,22,38,0.09)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A75F70] hover:shadow-[0_12px_24px_rgba(84,22,38,0.14)]"
        >
          <span>{PAGE_STORY.nextLabel}</span>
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
