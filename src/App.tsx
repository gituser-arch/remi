import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AtmosphericBackground } from './components/AtmosphericBackground';
import { MusicController } from './components/MusicController';
import { PhysicalStationerySheet } from './components/PhysicalStationerySheet';
import { SealedLetterCover } from './components/SealedLetterCover';
import {
  StationeryFooter,
  StationeryHeader,
} from './components/StationeryNavigation';
import { StationeryOrnament } from './components/StationeryOrnament';
import { SHEET_LIST } from './data/content';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { useReducedMotion } from './hooks/useReducedMotion';
import { SheetCelebration } from './pages/SheetCelebration';
import { SheetFeelings } from './pages/SheetFeelings';
import { SheetFinale } from './pages/SheetFinale';
import { SheetLetter } from './pages/SheetLetter';
import { SheetStory } from './pages/SheetStory';

export function App() {
  const [isSealed, setIsSealed] = useState(true);
  const [currentSheet, setCurrentSheet] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const audio = useAudioPlayer();
  const reducedMotion = useReducedMotion();

  const handleOpenLetter = useCallback(() => {
    setIsSealed(false);
    setCurrentSheet(0);
    setDirection(1);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSelectSheet = useCallback(
    (nextIndex: number) => {
      if (nextIndex === currentSheet) return;
      if (nextIndex < 0 || nextIndex >= SHEET_LIST.length) return;
      setDirection(nextIndex > currentSheet ? 1 : -1);
      setCurrentSheet(nextIndex);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentSheet]
  );

  const handleReseal = useCallback(() => {
    setIsSealed(true);
    setCurrentSheet(0);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const isFinale = !isSealed && currentSheet === 4;

  const pageTurnVariants = {
    enter: (dir: 1 | -1) =>
      reducedMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            rotateY: dir > 0 ? 18 : -18,
            x: dir > 0 ? 36 : -36,
            scale: 0.985,
          },
    center: {
      opacity: 1,
      rotateY: 0,
      x: 0,
      scale: 1,
    },
    exit: (dir: 1 | -1) =>
      reducedMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            rotateY: dir > 0 ? -18 : 18,
            x: dir > 0 ? -36 : 36,
            scale: 0.985,
          },
  };

  return (
    <div className="relative flex min-h-[100dvh] w-full items-stretch justify-center overflow-x-clip p-2 sm:p-4 md:p-6">
      {/* Warm Linen Tabletop Backdrop + Floating Petals & Golden Dust */}
      <AtmosphericBackground isFinale={isFinale} />

      <main
        className="relative z-10 flex w-full justify-center"
        style={{ perspective: '1800px' }}
      >
        <AnimatePresence mode="wait">
          {isSealed ? (
            <motion.div
              key="sealed-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="flex w-full"
            >
              <SealedLetterCover
                onFirstInteract={() => {
                  void audio.startPlayback();
                }}
                onOpenComplete={handleOpenLetter}
              />
            </motion.div>
          ) : (
            <motion.div
              key={`open-sheet-${currentSheet}`}
              custom={direction}
              variants={pageTurnVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                duration: reducedMotion ? 0.25 : 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                transformOrigin:
                  direction > 0 ? 'left center' : 'right center',
                transformStyle: 'preserve-3d',
              }}
              className="flex w-full"
            >
              <PhysicalStationerySheet
                variant={isFinale ? 'finale' : 'ivory'}
                className="px-6 py-7 sm:px-14 sm:py-10"
              >
                <StationeryOrnament variant={isFinale ? 'finale' : 'ivory'} />

                <div className="relative z-20 flex flex-1 flex-col">
                  <StationeryHeader
                    currentSheet={currentSheet}
                    isDarkTheme={isFinale}
                    onReseal={handleReseal}
                    rightSlot={
                      <MusicController audio={audio} isDarkTheme={isFinale} />
                    }
                  />

                  {currentSheet === 0 && (
                    <SheetLetter onNextSheet={() => handleSelectSheet(1)} />
                  )}
                  {currentSheet === 1 && (
                    <SheetCelebration onNextSheet={() => handleSelectSheet(2)} />
                  )}
                  {currentSheet === 2 && (
                    <SheetStory onNextSheet={() => handleSelectSheet(3)} />
                  )}
                  {currentSheet === 3 && (
                    <SheetFeelings onNextSheet={() => handleSelectSheet(4)} />
                  )}
                  {currentSheet === 4 && (
                    <SheetFinale onReseal={handleReseal} />
                  )}

                  <StationeryFooter
                    currentSheet={currentSheet}
                    totalSheets={SHEET_LIST.length}
                    onSelectSheet={handleSelectSheet}
                    isDarkTheme={isFinale}
                  />
                </div>
              </PhysicalStationerySheet>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
