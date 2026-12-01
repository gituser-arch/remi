import React from 'react';
import { SHEET_LIST } from '../data/content';

interface StationeryHeaderProps {
  currentSheet: number;
  isDarkTheme?: boolean;
  onReseal?: () => void;
  rightSlot?: React.ReactNode;
}

export const StationeryHeader: React.FC<StationeryHeaderProps> = ({
  currentSheet,
  isDarkTheme = false,
  onReseal,
  rightSlot,
}) => {
  const sheet = SHEET_LIST[currentSheet];

  return (
    <header
      className={`relative z-30 flex items-center justify-between border-b pb-3 pt-1 ${
        isDarkTheme ? 'border-white/15 text-[#F6CFD7]' : 'border-[#C99BA6]/35 text-[#6D3645]'
      }`}
    >
      <div className="flex items-center gap-3">
        {onReseal && (
          <button
            type="button"
            onClick={onReseal}
            className={`font-serif-editorial text-xs italic tracking-wide underline-offset-4 transition-opacity hover:underline ${
              isDarkTheme ? 'text-[#F6CFD7]/75 hover:text-white' : 'text-[#8C5361] hover:text-[#441320]'
            }`}
          >
            Cover
          </button>
        )}
        {onReseal && <span className="opacity-30">·</span>}
        <span className="font-serif-editorial text-xs tracking-[0.18em] uppercase sm:text-[13px]">
          Sheet {sheet.roman} <span className="hidden opacity-65 sm:inline">— {sheet.title}</span>
        </span>
      </div>

      <div>{rightSlot}</div>
    </header>
  );
};

interface StationeryFooterProps {
  currentSheet: number;
  totalSheets: number;
  onSelectSheet: (index: number) => void;
  isDarkTheme?: boolean;
}

export const StationeryFooter: React.FC<StationeryFooterProps> = ({
  currentSheet,
  totalSheets,
  onSelectSheet,
  isDarkTheme = false,
}) => {
  const canPrev = currentSheet > 0;
  const canNext = currentSheet < totalSheets - 1;

  return (
    <footer
      className={`relative z-20 mt-auto flex flex-col items-center gap-3 border-t pt-4 sm:flex-row sm:justify-between ${
        isDarkTheme ? 'border-white/15 text-[#F4C8D1]' : 'border-[#C99BA6]/35 text-[#6D3645]'
      }`}
    >
      {/* Previous Sheet */}
      <button
        type="button"
        disabled={!canPrev}
        onClick={() => canPrev && onSelectSheet(currentSheet - 1)}
        aria-label="Turn to previous sheet"
        className="group inline-flex items-center gap-2 font-serif-editorial text-sm italic tracking-wide transition-opacity disabled:pointer-events-none disabled:opacity-25"
      >
        <svg viewBox="0 0 24 12" fill="none" className="h-3 w-5 transition-transform group-hover:-translate-x-0.5">
          <path d="M22 6H2M2 6L7 1.5M2 6L7 10.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>Previous</span>
      </button>

      {/* Printed Stationery Roman Page Numerals */}
      <nav aria-label="Letter sheets" className="flex items-center gap-1.5 sm:gap-2.5">
        {SHEET_LIST.map((sheet) => {
          const active = sheet.id === currentSheet;
          return (
            <button
              key={sheet.id}
              type="button"
              onClick={() => onSelectSheet(sheet.id)}
              aria-current={active ? 'page' : undefined}
              aria-label={`Sheet ${sheet.roman}: ${sheet.title}`}
              className={`relative px-2 py-1 font-serif-editorial text-sm transition-all ${
                active
                  ? isDarkTheme
                    ? 'font-semibold text-white'
                    : 'font-semibold text-[#441320]'
                  : isDarkTheme
                    ? 'text-white/45 hover:text-white/80'
                    : 'text-[#8C5361]/60 hover:text-[#441320]'
              }`}
            >
              <span>{sheet.roman}</span>
              {active && (
                <span
                  className={`absolute inset-x-1.5 bottom-0 h-px ${
                    isDarkTheme ? 'bg-[#F2B8C6]' : 'bg-[#8D394E]'
                  }`}
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Next Sheet */}
      <button
        type="button"
        disabled={!canNext}
        onClick={() => canNext && onSelectSheet(currentSheet + 1)}
        aria-label="Turn to next sheet"
        className="group inline-flex items-center gap-2 font-serif-editorial text-sm italic tracking-wide transition-opacity disabled:pointer-events-none disabled:opacity-25"
      >
        <span>Next Sheet</span>
        <svg viewBox="0 0 24 12" fill="none" className="h-3 w-5 transition-transform group-hover:translate-x-0.5">
          <path d="M2 6H22M22 6L17 1.5M22 6L17 10.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </footer>
  );
};
