import React from 'react';
import type { IllustrationKey } from '../types/wedding';

interface CeremonyIllustrationProps {
  type: IllustrationKey;
  className?: string;
}

export const CeremonyIllustration: React.FC<CeremonyIllustrationProps> = ({
  type,
  className = 'w-14 h-14',
}) => {
  switch (type) {
    case 'ganesh':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" stroke="#C5A46D" strokeWidth="1.5" fill="#FFFDF8" />
          {/* Crown */}
          <path d="M24 20 L32 10 L40 20 Z" fill="#C5A46D" stroke="#641E32" strokeWidth="1.3" />
          {/* Ears */}
          <ellipse cx="19" cy="29" rx="6" ry="9" fill="#E5D2A4" stroke="#641E32" strokeWidth="1.4" />
          <ellipse cx="45" cy="29" rx="6" ry="9" fill="#E5D2A4" stroke="#641E32" strokeWidth="1.4" />
          {/* Face & Trunk */}
          <circle cx="32" cy="29" r="10" fill="#FFF9EF" stroke="#641E32" strokeWidth="1.5" />
          <path d="M32 30 Q32 43 39 42 Q42 41 40 37" stroke="#641E32" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          {/* Lotus base */}
          <path d="M18 48 Q32 42 46 48 Q32 54 18 48 Z" fill="#641E32" opacity="0.88" />
        </svg>
      );
    case 'mandap':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" stroke="#C5A46D" strokeWidth="1.5" fill="#FFFDF8" />
          {/* Dome & Toran Canopy */}
          <path d="M14 26 Q32 10 50 26 Z" fill="#641E32" stroke="#C5A46D" strokeWidth="1.4" />
          <path d="M16 26 Q24 31 32 26 Q40 31 48 26" stroke="#C5A46D" strokeWidth="1.8" fill="none" />
          {/* Pillars */}
          <rect x="17" y="26" width="4" height="23" fill="#C5A46D" />
          <rect x="43" y="26" width="4" height="23" fill="#C5A46D" />
          {/* Sacred Fire Kund */}
          <path d="M27 45 L37 45 L35 50 L29 50 Z" fill="#641E32" />
          <path d="M32 35 Q36 40 32 44 Q28 40 32 35 Z" fill="#D97706" />
        </svg>
      );
    case 'mosalu':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" stroke="#C5A46D" strokeWidth="1.5" fill="#FFFDF8" />
          {/* Ceremonial Platter / Thali */}
          <ellipse cx="32" cy="40" rx="18" ry="6" fill="#E5D2A4" stroke="#641E32" strokeWidth="1.5" />
          {/* Kalash & Gift Box */}
          <circle cx="26" cy="33" r="6" fill="#641E32" stroke="#C5A46D" strokeWidth="1.3" />
          <path d="M22 25 L26 20 L30 25" stroke="#2D6A4F" strokeWidth="2" strokeLinecap="round" />
          <rect x="34" y="29" width="11" height="9" rx="1.5" fill="#C5A46D" stroke="#641E32" strokeWidth="1.3" />
          <line x1="39.5" y1="29" x2="39.5" y2="38" stroke="#641E32" strokeWidth="1.3" />
        </svg>
      );
    case 'sangeet':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" stroke="#C5A46D" strokeWidth="1.5" fill="#FFFDF8" />
          {/* Dholak */}
          <ellipse cx="32" cy="37" rx="15" ry="9" fill="#641E32" stroke="#C5A46D" strokeWidth="1.6" />
          <ellipse cx="18" cy="37" rx="3.5" ry="8" fill="#E5D2A4" stroke="#641E32" strokeWidth="1.3" />
          <ellipse cx="46" cy="37" rx="3.5" ry="8" fill="#E5D2A4" stroke="#641E32" strokeWidth="1.3" />
          <path d="M22 30 L27 44 L32 30 L37 44 L42 30" stroke="#E5D2A4" strokeWidth="1.2" fill="none" />
          {/* Music notes */}
          <path d="M26 22 V14 L36 12 V20" stroke="#641E32" strokeWidth="1.6" />
          <circle cx="24" cy="22" r="2.2" fill="#C5A46D" />
          <circle cx="34" cy="20" r="2.2" fill="#C5A46D" />
        </svg>
      );
    case 'haldi':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" stroke="#C5A46D" strokeWidth="1.5" fill="#FFFDF8" />
          {/* Turmeric Bowl */}
          <path d="M18 35 Q32 49 46 35 Z" fill="#C5A46D" stroke="#641E32" strokeWidth="1.5" />
          <ellipse cx="32" cy="35" rx="14" ry="4.5" fill="#F59E0B" stroke="#641E32" strokeWidth="1.3" />
          {/* Marigold Petals */}
          <circle cx="23" cy="22" r="4" fill="#FBBF24" stroke="#B45309" strokeWidth="1" />
          <circle cx="41" cy="22" r="4" fill="#FBBF24" stroke="#B45309" strokeWidth="1" />
          <circle cx="32" cy="18" r="4.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1" />
        </svg>
      );
    case 'raas':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" stroke="#C5A46D" strokeWidth="1.5" fill="#FFFDF8" />
          {/* Crossed Dandiya Sticks */}
          <line x1="18" y1="44" x2="46" y2="18" stroke="#641E32" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="46" y1="44" x2="18" y2="18" stroke="#C5A46D" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="32" cy="17" r="2.5" fill="#641E32" />
          <circle cx="21" cy="46" r="2.5" fill="#C5A46D" />
          <circle cx="43" cy="46" r="2.5" fill="#641E32" />
          <path d="M22 48 Q32 54 42 48" stroke="#C5A46D" strokeWidth="1.5" fill="none" />
        </svg>
      );
    case 'baraat':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" stroke="#C5A46D" strokeWidth="1.5" fill="#FFFDF8" />
          {/* Royal Umbrella / Chhatri & Elephant Silhouette */}
          <path d="M20 22 Q32 13 44 22 Z" fill="#641E32" stroke="#C5A46D" strokeWidth="1.3" />
          <line x1="32" y1="22" x2="32" y2="30" stroke="#C5A46D" strokeWidth="1.5" />
          {/* Elephant body */}
          <rect x="20" y="30" width="22" height="14" rx="6" fill="#173B43" />
          <path d="M26 30 H38 V40 H26 Z" fill="#641E32" stroke="#C5A46D" strokeWidth="1" />
          <path d="M41 34 Q48 35 46 43" stroke="#173B43" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <rect x="23" y="42" width="4" height="7" rx="1" fill="#173B43" />
          <rect x="35" y="42" width="4" height="7" rx="1" fill="#173B43" />
        </svg>
      );
    case 'hastmelap':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" stroke="#C5A46D" strokeWidth="1.5" fill="#FFFDF8" />
          {/* Sacred Varmala / Garland & Joined Hands */}
          <path d="M16 32 Q24 25 32 31 Q40 25 48 32" stroke="#641E32" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <circle cx="32" cy="32" r="6" fill="#E5D2A4" stroke="#641E32" strokeWidth="1.5" />
          {/* Sacred Knot / Gathbandhan */}
          <path d="M22 44 Q32 37 42 44" stroke="#C5A46D" strokeWidth="2.5" fill="none" />
          <path d="M24 48 L32 39 L40 48" stroke="#641E32" strokeWidth="1.6" fill="none" />
          <circle cx="32" cy="19" r="3" fill="#D97706" />
        </svg>
      );
    case 'bhojan':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" stroke="#C5A46D" strokeWidth="1.5" fill="#FFFDF8" />
          {/* Royal Golden Thali & Bowls */}
          <circle cx="32" cy="33" r="16" fill="#E5D2A4" stroke="#641E32" strokeWidth="1.5" />
          <circle cx="32" cy="33" r="11" fill="#FFF9EF" stroke="#C5A46D" strokeWidth="1.2" />
          <circle cx="26" cy="28" r="2.8" fill="#641E32" opacity="0.85" />
          <circle cx="38" cy="28" r="2.8" fill="#D97706" opacity="0.85" />
          <circle cx="32" cy="38" r="3.4" fill="#641E32" opacity="0.8" />
          {/* Festive Top Diya Flame */}
          <path d="M32 10 Q35 14 32 17 Q29 14 32 10 Z" fill="#D97706" />
        </svg>
      );
  }
};

export const VenueIllustration: React.FC<{
  type: 'palace-plot' | 'temple';
  className?: string;
}> = ({ type, className = 'w-full h-40' }) => {
  if (type === 'temple') {
    return (
      <svg viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice" className={className} fill="none" aria-hidden="true">
        <rect width="320" height="150" fill="#FFFDF8" />
        {/* Temple Shikhar & Domes */}
        <path d="M160 16 L186 64 H134 Z" fill="#641E32" stroke="#C5A46D" strokeWidth="1.5" />
        <line x1="160" y1="6" x2="160" y2="16" stroke="#C5A46D" strokeWidth="2" />
        <path d="M160 7 L172 11 L160 15 Z" fill="#C5A46D" />
        <path d="M104 64 Q120 40 136 64 Z" fill="#C5A46D" opacity="0.85" />
        <path d="M184 64 Q200 40 216 64 Z" fill="#C5A46D" opacity="0.85" />
        {/* Mandir Facade */}
        <rect x="86" y="64" width="148" height="62" fill="#F7EEDF" stroke="#C5A46D" strokeWidth="1.5" />
        <path d="M142 126 V92 Q160 76 178 92 V126 Z" fill="#641E32" stroke="#C5A46D" strokeWidth="1.5" />
        <rect x="64" y="126" width="192" height="10" rx="2" fill="#C5A46D" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice" className={className} fill="none" aria-hidden="true">
      <rect width="320" height="150" fill="#173B43" />
      {/* Royal Pavilion Arches */}
      <path
        d="M36 126 V64 L66 64 L66 48 Q84 30 102 48 V64 H126 V42 Q160 14 194 42 V64 H218 V48 Q236 30 254 48 V64 H284 V126 Z"
        fill="#FFF9EF"
        stroke="#C5A46D"
        strokeWidth="1.8"
      />
      <path d="M138 126 V84 Q160 64 182 84 V126 Z" fill="#641E32" stroke="#C5A46D" strokeWidth="1.5" />
      <path d="M70 126 V90 Q86 76 102 90 V126 Z" fill="#173B43" stroke="#C5A46D" strokeWidth="1.2" />
      <path d="M218 126 V90 Q234 76 250 90 V126 Z" fill="#173B43" stroke="#C5A46D" strokeWidth="1.2" />
      {/* Marigold Toran Accent */}
      <path d="M40 66 Q160 78 280 66" stroke="#F59E0B" strokeWidth="2.4" strokeDasharray="4 4" />
    </svg>
  );
};
