import React from 'react';
import pressedRoseImg from '../assets/images/pressed-rose.jpg';
import { CutoutImage } from './CutoutImage';

interface PressedFlowerSprigProps {
  className?: string;
}

/**
 * Photorealistic pressed dried blush garden rose, eucalyptus & baby's-breath specimen
 * with transparent edge cutout and soft paper-contact shadow.
 */
export const PressedFlowerSprig: React.FC<PressedFlowerSprigProps> = ({
  className = '',
}) => (
  <div className={`pointer-events-none select-none ${className}`}>
    <CutoutImage
      src={pressedRoseImg}
      alt=""
      threshold={236}
      className="h-full w-full object-contain"
      style={{
        filter: 'drop-shadow(2px 6px 8px rgba(72, 22, 34, 0.22))',
      }}
    />
  </div>
);

/**
 * Subtle blind-embossed botanical crest pressed directly into the cotton paper fibres.
 */
export const BlindEmbossCrest: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 220 220"
    fill="none"
    className={`pointer-events-none select-none ${className}`}
  >
    <g stroke="#9A5365" strokeOpacity="0.11" strokeWidth="1.2">
      <circle cx="110" cy="110" r="88" strokeDasharray="3 4" />
      <circle cx="110" cy="110" r="76" />
      <path d="M54 146 C38 116 42 74 72 50" strokeLinecap="round" />
      <path d="M166 146 C182 116 178 74 148 50" strokeLinecap="round" />
      <path
        d="M46 106 C36 96 42 82 54 86 C56 96 52 103 46 106Z"
        fill="#FFFFFF"
        fillOpacity="0.18"
      />
      <path
        d="M174 106 C184 96 178 82 166 86 C164 96 168 103 174 106Z"
        fill="#FFFFFF"
        fillOpacity="0.18"
      />
      <path
        d="M110 28 L113 38 L123 38 L115 44 L118 54 L110 48 L102 54 L105 44 L97 38 L107 38 Z"
        fill="#FFFFFF"
        fillOpacity="0.14"
      />
    </g>
  </svg>
);
