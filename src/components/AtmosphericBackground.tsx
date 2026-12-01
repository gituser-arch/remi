import React from 'react';
import { CanvasAtmosphere } from './CanvasAtmosphere';

interface AtmosphericBackgroundProps {
  isFinale?: boolean;
}

export const AtmosphericBackground: React.FC<AtmosphericBackgroundProps> = ({
  isFinale = false,
}) => {
  return (
    <>
      {/* Warm Candlelit Linen Tabletop Backdrop Behind the Stationery Sheet */}
      <div
        aria-hidden="true"
        className={`tabletop-linen pointer-events-none fixed inset-0 z-0 transition-colors duration-1000 ${
          isFinale
            ? 'bg-gradient-to-br from-[#230811] via-[#370E1C] to-[#220710]'
            : 'bg-gradient-to-br from-[#E4C5CC] via-[#D9B5BE] to-[#CEABB1]'
        }`}
      >
        <div
          className="absolute inset-0"
          style={{
            background: isFinale
              ? 'radial-gradient(circle at 50% 45%, rgba(164,62,91,0.28) 0%, transparent 70%)'
              : 'radial-gradient(circle at 50% 42%, rgba(255,244,242,0.48) 0%, transparent 72%)',
          }}
        />
      </div>

      {/* Real-Time 60fps HTML5 Canvas Petals & Golden Candlelight Motes */}
      <CanvasAtmosphere isFinale={isFinale} />
    </>
  );
};
