import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Music2, Pause, Play, Upload, Volume2, VolumeX } from 'lucide-react';
import { AudioPlayerState } from '../hooks/useAudioPlayer';

interface MusicControllerProps {
  audio: AudioPlayerState;
  isDarkTheme?: boolean;
}

function formatTime(seconds: number): string {
  if (!seconds || !Number.isFinite(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export const MusicController: React.FC<MusicControllerProps> = ({
  audio,
  isDarkTheme = false,
}) => {
  const [expanded, setExpanded] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      audio.loadPreviewFile(file);
    }
  };

  return (
    <div className="relative flex flex-col items-end">
      {/* Discreet Engraved Stationery Music Control */}
      <div
        className={`flex items-center gap-1.5 border-b pb-0.5 transition-colors duration-500 ${
          isDarkTheme
            ? 'border-white/20 text-[#FCECEE]'
            : 'border-[#B57B89]/35 text-[#541626]'
        }`}
      >
        <button
          type="button"
          onClick={() => {
            if (audio.hasTrack) {
              void audio.togglePlay();
            } else {
              setExpanded((prev) => !prev);
            }
          }}
          aria-label={audio.isPlaying ? 'Pause music' : 'Play music'}
          className={`flex h-6 w-6 items-center justify-center rounded-full transition-colors ${
            isDarkTheme ? 'hover:bg-white/10' : 'hover:bg-[#E7C2CA]/45'
          }`}
        >
          {audio.isPlaying ? (
            <Pause className="h-3 w-3" />
          ) : (
            <Play className="ml-0.5 h-3 w-3" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-label="Open soundtrack controls"
          className="flex items-center gap-1.5 py-0.5 pr-0.5 text-left"
        >
          <Music2
            className={`h-3 w-3 ${
              audio.isPlaying ? 'animate-pulse text-[#B5596D]' : 'opacity-65'
            }`}
          />
          <span className="max-w-[82px] truncate font-serif-editorial text-xs italic tracking-wide sm:max-w-[130px] sm:text-[13px]">
            {audio.hasTrack ? audio.trackName : 'Music'}
          </span>
        </button>
      </div>

      {/* Discreet Popover Stationery Card */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            className={`absolute right-0 top-9 z-50 w-68 border p-4 shadow-xl backdrop-blur-md ${
              isDarkTheme
                ? 'border-[#F2B8C6]/25 bg-[#36101D]/95 text-[#FCECEE]'
                : 'border-[#C99BA6]/45 bg-[#FCF5F2]/96 text-[#441320]'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] opacity-60">
                  Accompaniment
                </p>
                <p className="mt-0.5 truncate font-serif-editorial text-lg italic">
                  {audio.hasTrack ? audio.trackName : 'No MP3 Added'}
                </p>
                <p className="mt-0.5 text-[11px] opacity-65">{audio.sourceHint}</p>
              </div>

              <button
                type="button"
                onClick={audio.toggleMute}
                aria-label={audio.isMuted ? 'Unmute music' : 'Mute music'}
                className={`rounded-full p-1.5 transition-colors ${
                  isDarkTheme ? 'hover:bg-white/10' : 'hover:bg-[#EBD2D7]'
                }`}
              >
                {audio.isMuted || audio.volume === 0 ? (
                  <VolumeX className="h-4 w-4 opacity-75" />
                ) : (
                  <Volume2 className="h-4 w-4 opacity-85" />
                )}
              </button>
            </div>

            {audio.hasTrack ? (
              <>
                <div className="mt-3.5">
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.005}
                    value={audio.progress}
                    onChange={(e) => audio.seekTo(parseFloat(e.target.value))}
                    aria-label="Seek music"
                    className="h-1 w-full cursor-pointer accent-[#8D394E]"
                  />
                  <div className="mt-1 flex justify-between text-[10px] opacity-60">
                    <span>{formatTime(audio.currentTime)}</span>
                    <span>{formatTime(audio.duration)}</span>
                  </div>
                </div>

                <div className="mt-2.5 flex items-center gap-2.5">
                  <span className="text-[10px] uppercase tracking-widest opacity-60">
                    Vol
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.02}
                    value={audio.isMuted ? 0 : audio.volume}
                    onChange={(e) => audio.setVolume(parseFloat(e.target.value))}
                    aria-label="Adjust volume"
                    className="h-1 w-full cursor-pointer accent-[#8D394E]"
                  />
                </div>
              </>
            ) : (
              <div
                className={`mt-3 border p-2.5 text-xs leading-relaxed ${
                  isDarkTheme
                    ? 'border-white/15 bg-white/5 text-white/80'
                    : 'border-[#DFC0C6] bg-[#FAF0EE] text-[#6D3B49]'
                }`}
              >
                <p>
                  Place your <code>.mp3</code> inside{' '}
                  <code>src/assets/audio/</code> so it plays automatically when the
                  seal opens.
                </p>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className={`mt-2 inline-flex w-full items-center justify-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors ${
                    isDarkTheme
                      ? 'border-white/25 hover:bg-white/15'
                      : 'border-[#B57B89]/45 bg-white/80 hover:bg-[#F4DCE0]'
                  }`}
                >
                  <Upload className="h-3.5 w-3.5" />
                  Preview MP3 Now
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="audio/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
