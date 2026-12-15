import React from 'react';

interface RoyalDividerProps {
  tone?: 'gold-on-ivory' | 'gold-on-dark';
  label?: string;
}

export const RoyalDivider: React.FC<RoyalDividerProps> = ({
  tone = 'gold-on-ivory',
  label,
}) => {
  const lineColor = tone === 'gold-on-dark' ? 'bg-[#C5A46D]/55' : 'bg-[#C5A46D]/70';
  const accentColor = tone === 'gold-on-dark' ? 'text-[#E5D2A4]' : 'text-[#641E32]';

  return (
    <div className="flex items-center justify-center gap-3 my-4" aria-hidden="true">
      <span className={`h-px w-12 sm:w-24 ${lineColor}`} />
      <svg viewBox="0 0 36 20" className="w-8 h-4 text-[#C5A46D]" fill="currentColor">
        <path d="M18 1 L22 10 L18 19 L14 10 Z" />
        <circle cx="6" cy="10" r="2.2" />
        <circle cx="30" cy="10" r="2.2" />
      </svg>
      {label && (
        <span className={`font-gu-serif text-xs sm:text-sm font-semibold ${accentColor}`}>
          {label}
        </span>
      )}
      <span className={`h-px w-12 sm:w-24 ${lineColor}`} />
    </div>
  );
};
