import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { SITE_CONFIG } from '../data/content';

// Automatically detect any audio file placed inside src/assets/audio/
const bundledAudioModules = import.meta.glob(
  '../assets/audio/*.{mp3,wav,ogg,m4a,aac}',
  { eager: true, import: 'default' }
) as Record<string, string>;

export interface AudioPlayerState {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  progress: number;
  duration: number;
  currentTime: number;
  hasTrack: boolean;
  trackName: string;
  sourceHint: string;
  togglePlay: () => Promise<void>;
  startPlayback: () => Promise<void>;
  toggleMute: () => void;
  setVolume: (val: number) => void;
  seekTo: (ratio: number) => void;
  loadPreviewFile: (file: File) => void;
}

function formatTrackLabel(path: string): string {
  const filename = path.split('/').pop() || SITE_CONFIG.defaultTrackTitle;
  return filename
    .replace(/\.[^/.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function useAudioPlayer(): AudioPlayerState {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<number | null>(null);
  const previewUrlRef = useRef<string | null>(null);

  const detectedBundledEntry = useMemo(() => {
    const entries = Object.entries(bundledAudioModules);
    if (entries.length === 0) return null;

    const preferred = entries.find(([path]) =>
      path.toLowerCase().endsWith(SITE_CONFIG.preferredAudioFileName.toLowerCase())
    );
    const [rawPath, url] = preferred ?? entries[0];
    return {
      url,
      name: formatTrackLabel(rawPath),
    };
  }, []);

  const [trackUrl, setTrackUrl] = useState<string | null>(
    detectedBundledEntry?.url ?? null
  );
  const [trackName, setTrackName] = useState<string>(
    detectedBundledEntry?.name ?? SITE_CONFIG.defaultTrackTitle
  );
  const [sourceHint, setSourceHint] = useState<string>(
    detectedBundledEntry ? 'Loaded from src/assets/audio' : 'Checking audio...'
  );
  const [hasTrack, setHasTrack] = useState<boolean>(Boolean(detectedBundledEntry));
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(0.75);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const publicFallbackPath = `/audio/${SITE_CONFIG.preferredAudioFileName}`;

  useEffect(() => {
    if (detectedBundledEntry) return;

    let cancelled = false;
    fetch(publicFallbackPath, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && !contentType.includes('text/html')) {
          setTrackUrl(publicFallbackPath);
          setTrackName(formatTrackLabel(publicFallbackPath));
          setSourceHint('Loaded from public/audio');
          setHasTrack(true);
        } else {
          setHasTrack(false);
          setSourceHint(`Place ${SITE_CONFIG.preferredAudioFileName} in src/assets/audio/`);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setHasTrack(false);
          setSourceHint(`Place ${SITE_CONFIG.preferredAudioFileName} in src/assets/audio/`);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [detectedBundledEntry, publicFallbackPath]);

  useEffect(() => {
    if (!trackUrl) {
      audioRef.current = null;
      return;
    }

    const audio = new Audio(trackUrl);
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = isMuted ? 0 : volume;
    audioRef.current = audio;

    const onLoadedMetadata = () => {
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    };
    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime || 0);
    };
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onError = () => {
      setHasTrack(false);
      setIsPlaying(false);
      setSourceHint('Unable to load audio file');
    };

    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('error', onError);

    return () => {
      if (fadeIntervalRef.current) {
        window.clearInterval(fadeIntervalRef.current);
      }
      audio.pause();
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('error', onError);
    };
  }, [trackUrl]);

  useEffect(() => {
    if (audioRef.current && !fadeIntervalRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  const clearFade = () => {
    if (fadeIntervalRef.current) {
      window.clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }
  };

  const fadeVolumeTo = useCallback(
    (targetVolume: number, onComplete?: () => void) => {
      const audio = audioRef.current;
      if (!audio) return;
      clearFade();

      const startVolume = audio.volume;
      const steps = 14;
      let step = 0;

      fadeIntervalRef.current = window.setInterval(() => {
        step += 1;
        if (!audioRef.current) {
          clearFade();
          return;
        }
        const ratio = step / steps;
        audioRef.current.volume = Math.max(
          0,
          Math.min(1, startVolume + (targetVolume - startVolume) * ratio)
        );
        if (step >= steps) {
          clearFade();
          onComplete?.();
        }
      }, 45);
    },
    []
  );

  const startPlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !hasTrack) return;
    try {
      if (audio.paused) {
        audio.volume = 0;
        await audio.play();
        fadeVolumeTo(isMuted ? 0 : volume);
      }
    } catch {
      // Never autoplay before user gesture; handled gracefully
    }
  }, [fadeVolumeTo, hasTrack, isMuted, volume]);

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !hasTrack) return;

    if (audio.paused) {
      try {
        audio.volume = 0;
        await audio.play();
        fadeVolumeTo(isMuted ? 0 : volume);
      } catch {
        setIsPlaying(false);
      }
    } else {
      fadeVolumeTo(0, () => {
        audio.pause();
        audio.volume = isMuted ? 0 : volume;
      });
    }
  }, [fadeVolumeTo, hasTrack, isMuted, volume]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const setVolume = useCallback(
    (val: number) => {
      const clamped = Math.max(0, Math.min(1, val));
      setVolumeState(clamped);
      if (clamped > 0 && isMuted) {
        setIsMuted(false);
      }
    },
    [isMuted]
  );

  const seekTo = useCallback(
    (ratio: number) => {
      const audio = audioRef.current;
      if (!audio || !duration) return;
      const clamped = Math.max(0, Math.min(1, ratio));
      audio.currentTime = clamped * duration;
      setCurrentTime(audio.currentTime);
    },
    [duration]
  );

  const loadPreviewFile = useCallback((file: File) => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
    }
    const objectUrl = URL.createObjectURL(file);
    previewUrlRef.current = objectUrl;
    setTrackUrl(objectUrl);
    setTrackName(formatTrackLabel(file.name));
    setSourceHint('Previewing local MP3');
    setHasTrack(true);
    window.setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.volume = 0;
        audioRef.current
          .play()
          .then(() => {
            fadeVolumeTo(volume);
          })
          .catch(() => {});
      }
    }, 100);
  }, [fadeVolumeTo, volume]);

  const progress = duration > 0 ? currentTime / duration : 0;

  return {
    isPlaying,
    isMuted,
    volume,
    progress,
    duration,
    currentTime,
    hasTrack,
    trackName,
    sourceHint,
    togglePlay,
    startPlayback,
    toggleMute,
    setVolume,
    seekTo,
    loadPreviewFile,
  };
}
