import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CheckCircle2, Send, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { royalAudio } from '../utils/royalAudio';
import { trackFootprint } from '../utils/footprintTracker';
import { RoyalDivider } from './RoyalDivider';
import { useLanguage } from '../context/LanguageContext';
import { uiText } from '../data/translations';
import { sanskritRsvpCopy } from '../data/sanskritData';
import { Tilt3DCard } from './Tilt3DCard';

const VIBE_OPTIONS = [
  '🙏 Heartfelt Blessings',
  '💃 Ready for Garba Night!',
  '🍛 Here for the Royal Feast!',
  '🥂 Forever Happy Together!',
] as const;

const QUICK_BLESSINGS = [
  'Wishing Parth & Vidhi a lifetime of love, laughter & togetherness! ❤️',
  'Saving all my energy for Raas-Garba & Bhojan Samarambh! 💃🕺',
  'પાર્થ અને વિધિને શુભ લગ્નના હાર્દિક આશીર્વાદ અને શુભેચ્છાઓ! 🙏',
];

export const RSVPSection: React.FC = () => {
  const { lang } = useLanguage();
  const t = uiText[lang].rsvp;
  const activeVibeOptions = lang === 'sa' ? sanskritRsvpCopy.vibeOptions : VIBE_OPTIONS;
  const activeQuickBlessings = lang === 'sa' ? sanskritRsvpCopy.quickBlessings : QUICK_BLESSINGS;
  const [guestName, setGuestName] = useState('');
  const [relationOrCity, setRelationOrCity] = useState('');
  const [vibeIdx, setVibeIdx] = useState(0);
  const vibe = activeVibeOptions[vibeIdx] ?? activeVibeOptions[0];
  const [personalMessage, setPersonalMessage] = useState('');
  const [diyaLit, setDiyaLit] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [lastSubmittedNote, setLastSubmittedNote] = useState<{
    name: string;
    vibe: string;
    message: string;
  } | null>(null);

  const handleLightDiya = () => {
    if (!diyaLit) {
      setDiyaLit(true);
      trackFootprint('diya_lit');
      royalAudio.playWaxSealSfx();
      void confetti({
        particleCount: 28,
        spread: 55,
        origin: { y: 0.72 },
        colors: ['#F59E0B', '#E5D2A4', '#C5A46D'],
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = guestName.trim();
    const cleanRelation = relationOrCity.trim();
    const cleanMessage = personalMessage.trim();

    if (cleanName.length < 2) {
      setErrorMsg(lang === 'sa' ? sanskritRsvpCopy.errorName : 'Please enter your name or family name.');
      return;
    }
    if (cleanMessage.length < 2) {
      setErrorMsg(
        lang === 'sa'
          ? sanskritRsvpCopy.errorMessage
          : 'Please write a short blessing or fun wish for Parth & Vidhi!'
      );
      return;
    }

    const syntheticRef = String(Date.now()).slice(-10);
    const formattedMessage = `[${vibe}]${cleanRelation ? ` (${cleanRelation})` : ''} — ${cleanMessage}`;

    setSubmitting(true);
    try {
      const { data, error } = await supabase.rpc('submit_pv_rsvp', {
        p_guest_name: cleanName,
        p_mobile: syntheticRef,
        p_guest_count: 1,
        p_attendance: 'accept',
        p_message: formattedMessage,
      });

      if (error) {
        if (error.code === 'PGRST202' || error.message?.includes('submit_pv_rsvp')) {
          setErrorMsg(
            lang === 'sa'
              ? sanskritRsvpCopy.errorDb
              : 'Blessings database is not initialized yet. Please run supabase/schema.sql in your Supabase SQL Editor first.'
          );
        } else {
          setErrorMsg(
            lang === 'sa'
              ? sanskritRsvpCopy.errorSend
              : error.message || 'Unable to send your blessing. Please try again.'
          );
        }
        return;
      }

      const result = data as { ok?: boolean; error?: string } | null;
      if (!result || !result.ok) {
        setErrorMsg(
          lang === 'sa'
            ? sanskritRsvpCopy.errorRecord
            : result?.error || 'Could not record your blessing.'
        );
        return;
      }

      setLastSubmittedNote({ name: cleanName, vibe, message: cleanMessage });
      setSubmitted(true);
      trackFootprint('rsvp_submitted');
      if (!diyaLit) setDiyaLit(true);
      void confetti({
        particleCount: 75,
        spread: 85,
        origin: { y: 0.65 },
        colors: ['#C5A46D', '#E5D2A4', '#641E32', '#F59E0B'],
      });
    } catch {
      setErrorMsg(
        lang === 'sa'
          ? sanskritRsvpCopy.errorNetwork
          : 'Network error while connecting to Supabase. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#FFF9EF] ivory-paper-surface border-t border-[#C5A46D]/35"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <p className="font-display text-xs uppercase tracking-[0.34em] text-[#641E32] font-semibold">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-[#641E32]">
            {t.heading}
          </h2>
          <RoyalDivider tone="gold-on-ivory" label={t.divider} />
        </div>

        {/* Interactive Signature Cultural Moment: Ultra-Realistic Brass Oil Diya */}
        <div className="mb-9 flex flex-col items-center text-center">
          <Tilt3DCard intensity={6} className="w-full max-w-xl rounded-2xl">
            <button
              type="button"
              onClick={handleLightDiya}
              aria-pressed={diyaLit}
              className={`group relative w-full px-5 sm:px-7 py-4 sm:py-5 rounded-2xl border-2 transition-all duration-500 flex flex-col sm:flex-row items-center justify-between gap-4 cursor-pointer overflow-hidden ${
                diyaLit
                  ? 'bg-gradient-to-r from-[#4F1426] via-[#641E32] to-[#3B0E1B] border-[#E5D2A4] text-[#FFF9EF] shadow-[0_18px_45px_rgba(100,30,50,0.45),0_0_55px_rgba(245,158,11,0.35)]'
                  : 'bg-gradient-to-r from-[#173B43] via-[#1F4F5A] to-[#173B43] border-[#E5D2A4] text-[#FFF9EF] shadow-[0_16px_40px_rgba(16,42,48,0.35),0_0_25px_rgba(197,164,109,0.22)] hover:brightness-110'
              }`}
            >
              {/* Subtle Gold Shimmer Sweep when Unlit to Catch Eye */}
              {!diyaLit && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-[#E5D2A4]/15 to-transparent -translate-x-full animate-[glassShimmer_4.5s_ease-in-out_infinite]"
                />
              )}

              <div className="flex items-center gap-4">
                {/* Ultra-Realistic Sculpted Brass & Terracotta Diya + Multi-Layered Flame */}
                <span className="relative flex items-center justify-center w-16 h-16 shrink-0">
                  {!diyaLit && (
                    <span
                      aria-hidden="true"
                      className="absolute top-2 w-6 h-6 rounded-full border border-[#E5D2A4]/80 animate-ping pointer-events-none"
                    />
                  )}

                  {/* Warm Ambient Flame Halo when Lit */}
                  {diyaLit && (
                    <motion.span
                      aria-hidden="true"
                      animate={{
                        scale: [1, 1.18, 0.96, 1.12, 1],
                        opacity: [0.55, 0.85, 0.6, 0.8, 0.55],
                      }}
                      transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute -top-3 w-16 h-16 rounded-full bg-[radial-gradient(circle,rgba(253,224,71,0.75)_0%,rgba(245,158,11,0.38)_42%,transparent_72%)] pointer-events-none"
                    />
                  )}

              <svg viewBox="0 0 80 80" className="w-16 h-16 relative z-10 overflow-visible" aria-hidden="true">
                <defs>
                  <linearGradient id="diyaBrassOuter" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F3DC9F" />
                    <stop offset="35%" stopColor="#C59B4E" />
                    <stop offset="70%" stopColor="#8C6226" />
                    <stop offset="100%" stopColor="#5C3D14" />
                  </linearGradient>
                  <linearGradient id="diyaBrassRim" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#9A7032" />
                    <stop offset="35%" stopColor="#F7E5B4" />
                    <stop offset="65%" stopColor="#D4AF6A" />
                    <stop offset="100%" stopColor="#7E5720" />
                  </linearGradient>
                  <radialGradient id="diyaOilPool" cx="50%" cy="45%" r="55%">
                    <stop offset="0%" stopColor={diyaLit ? '#FBBF24' : '#D9A441'} />
                    <stop offset="65%" stopColor="#8B5A19" />
                    <stop offset="100%" stopColor="#4A2C0A" />
                  </radialGradient>
                  <linearGradient id="flameOuterGrad" x1="50%" y1="100%" x2="50%" y2="0%">
                    <stop offset="0%" stopColor="#DC2626" />
                    <stop offset="45%" stopColor="#F97316" />
                    <stop offset="85%" stopColor="#FACC15" />
                    <stop offset="100%" stopColor="#FEF08A" />
                  </linearGradient>
                  <linearGradient id="flameCoreGrad" x1="50%" y1="100%" x2="50%" y2="0%">
                    <stop offset="0%" stopColor="#F59E0B" />
                    <stop offset="50%" stopColor="#FEF08A" />
                    <stop offset="100%" stopColor="#FFFFFF" />
                  </linearGradient>
                </defs>

                {/* Soft Ground Shadow */}
                <ellipse cx="40" cy="67" rx="22" ry="4" fill="rgba(0,0,0,0.32)" />

                {/* Sculpted Brass Pedestal Base */}
                <path d="M30 62 L50 62 L53 66 Q40 69 27 66 Z" fill="url(#diyaBrassOuter)" />

                {/* Diya Bowl Body */}
                <path
                  d="M14 48 Q18 64 40 64 Q62 64 66 48 Q56 54 40 54 Q24 54 14 48 Z"
                  fill="url(#diyaBrassOuter)"
                  stroke="#F3DC9F"
                  strokeWidth="0.6"
                />

                {/* Carved Decorative Flutes on Bowl */}
                <path d="M24 54 Q26 60 30 62" stroke="#5C3D14" strokeWidth="1" opacity="0.55" fill="none" />
                <path d="M40 55 L40 63" stroke="#5C3D14" strokeWidth="1" opacity="0.55" fill="none" />
                <path d="M56 54 Q54 60 50 62" stroke="#5C3D14" strokeWidth="1" opacity="0.55" fill="none" />

                {/* Top Spout & Brass Rim */}
                <ellipse cx="40" cy="48" rx="26" ry="7.5" fill="url(#diyaBrassRim)" />

                {/* Pooled Ghee / Oil */}
                <ellipse cx="40" cy="48" rx="22" ry="5.5" fill="url(#diyaOilPool)" />

                {/* Specular Oil Reflection when Lit */}
                {diyaLit && (
                  <ellipse cx="40" cy="49" rx="11" ry="2.2" fill="#FEF08A" opacity="0.48" />
                )}

                {/* Cotton Wick */}
                <path d="M38.5 47 Q40 41 40.5 37" stroke="#E8DCC8" strokeWidth="2.4" strokeLinecap="round" fill="none" />
                <circle cx="40.3" cy="37" r="1.4" fill={diyaLit ? '#F59E0B' : '#49302D'} />

                {/* Animated Live Flickering Flame */}
                {diyaLit && (
                  <motion.g
                    style={{ transformOrigin: '40px 38px' }}
                    animate={{
                      scaleY: [1, 1.12, 0.94, 1.08, 1],
                      scaleX: [1, 0.93, 1.05, 0.96, 1],
                      skewX: [0, -3, 2.5, -1.5, 0],
                    }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    {/* Outer Saffron-Gold Teardrop */}
                    <path
                      d="M40 38 C32 35, 31 24, 40 12 C49 24, 48 35, 40 38 Z"
                      fill="url(#flameOuterGrad)"
                    />
                    {/* Incandescent White-Gold Inner Core */}
                    <path
                      d="M40 37 C36 35, 35.5 27, 40 19 C44.5 27, 44 35, 40 37 Z"
                      fill="url(#flameCoreGrad)"
                    />
                    {/* Faint Blue-Hot Wick Base */}
                    <ellipse cx="40" cy="35.5" rx="2.2" ry="1.3" fill="#60A5FA" opacity="0.55" />
                  </motion.g>
                )}
              </svg>

              {/* Floating Ember Sparks when Lit */}
              {diyaLit && (
                <>
                  <motion.span
                    aria-hidden="true"
                    animate={{ y: [-2, -22], x: [0, -4], opacity: [0, 0.95, 0], scale: [0.6, 1, 0.3] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                    className="absolute top-2 left-1/2 w-1 h-1 rounded-full bg-amber-300 pointer-events-none"
                  />
                  <motion.span
                    aria-hidden="true"
                    animate={{ y: [-1, -26], x: [1, 5], opacity: [0, 0.85, 0], scale: [0.5, 1, 0.2] }}
                    transition={{ duration: 2.2, delay: 0.7, repeat: Infinity, ease: 'easeOut' }}
                    className="absolute top-3 left-1/2 w-1 h-1 rounded-full bg-yellow-200 pointer-events-none"
                  />
                </>
              )}
            </span>

                <div className="text-center sm:text-left">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#E5D2A4]/15 border border-[#E5D2A4]/45 font-display text-[9px] uppercase tracking-[0.22em] text-[#E5D2A4] mb-1">
                    {diyaLit
                      ? lang === 'sa'
                        ? sanskritRsvpCopy.diyaBadgeLit
                        : 'Sacred Wish Offered'
                      : lang === 'sa'
                      ? sanskritRsvpCopy.diyaBadgeUnlit
                      : 'Interactive Moment'}
                  </span>
                  <span className="block font-display text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-[#FFF9EF]">
                    {diyaLit ? t.diyaLitTitle : t.diyaUnlitTitle}
                  </span>
                  <span className="block font-gu-serif text-xs mt-0.5 text-[#E5D2A4]">
                    {diyaLit ? t.diyaLitSub : t.diyaUnlitSub}
                  </span>
                </div>
              </div>

              {!diyaLit && (
                <span className="shrink-0 px-4 py-2 rounded-full royal-gold-foil text-[#2C1814] font-display text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] shadow-[0_6px_18px_rgba(229,210,164,0.45)] group-hover:scale-105 transition-transform">
                  {lang === 'sa' ? sanskritRsvpCopy.lightDiyaBtn : 'Light Diya'}
                </span>
              )}
            </button>
          </Tilt3DCard>
        </div>

        <div className="royal-stationery-card rounded-3xl p-6 sm:p-10 md:p-12 cinema-3d-rise">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center py-8 space-y-4"
            >
              <CheckCircle2 className="w-16 h-16 text-[#173B43] mx-auto" />
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#641E32]">
                {t.thankTitle}
              </h3>
              <p className="font-gu-serif text-lg text-[#8F6B35]">
                {t.thankSub}
              </p>
              {lastSubmittedNote && (
                <div className="max-w-md mx-auto rounded-2xl border border-[#C5A46D]/60 bg-[#FFFDF8] p-4 text-left shadow-sm">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-display font-bold text-[#641E32]">
                      {lastSubmittedNote.name}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#641E32]/10 text-[#641E32] font-medium">
                      {lastSubmittedNote.vibe}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#49302D] font-gu-sans">
                    &ldquo;{lastSubmittedNote.message}&rdquo;
                  </p>
                </div>
              )}
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setPersonalMessage('');
                }}
                className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#C5A46D] text-xs font-display font-bold uppercase tracking-wider text-[#641E32] hover:bg-[#E8DCC8]/40 transition-colors cursor-pointer"
              >
                {lang === 'sa' ? sanskritRsvpCopy.sendAnother : 'Send Another Blessing ✨'}
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#641E32]/10 border border-[#641E32]/35 text-xs sm:text-sm text-[#641E32] font-medium"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="rsvp-guest-name"
                    className="block font-display text-xs uppercase tracking-[0.18em] font-bold text-[#641E32] mb-2"
                  >
                    {t.guestName}
                  </label>
                  <input
                    id="rsvp-guest-name"
                    name="guestName"
                    type="text"
                    autoComplete="name"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder={
                      lang === 'sa'
                        ? sanskritRsvpCopy.namePlaceholder
                        : 'e.g. Rakeshbhai & Family'
                    }
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#C5A46D]/60 text-sm text-[#49302D] focus:outline-none focus:ring-2 focus:ring-[#641E32]/40"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rsvp-relation"
                    className="block font-display text-xs uppercase tracking-[0.18em] font-bold text-[#641E32] mb-2"
                  >
                    {t.mobile}
                  </label>
                  <input
                    id="rsvp-relation"
                    name="relationOrCity"
                    type="text"
                    value={relationOrCity}
                    onChange={(e) => setRelationOrCity(e.target.value)}
                    placeholder={
                      lang === 'sa'
                        ? sanskritRsvpCopy.relationPlaceholder
                        : "e.g. Groom's Friend • Bhavnagar"
                    }
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#C5A46D]/60 text-sm text-[#49302D] focus:outline-none focus:ring-2 focus:ring-[#641E32]/40"
                  />
                </div>
              </div>

              <div>
                <span className="block font-display text-xs uppercase tracking-[0.18em] font-bold text-[#641E32] mb-2">
                  {t.attendance}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeVibeOptions.map((option, idx) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setVibeIdx(idx)}
                      className={`py-3 px-4 rounded-xl border text-xs font-display font-bold tracking-[0.08em] transition-all cursor-pointer ${
                        vibeIdx === idx
                          ? 'bg-[#641E32] text-[#E5D2A4] border-[#641E32] shadow-md'
                          : 'bg-white text-[#49302D] border-[#C5A46D]/60 hover:border-[#641E32]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="rsvp-message"
                  className="block font-display text-xs uppercase tracking-[0.18em] font-bold text-[#641E32] mb-2"
                >
                  {t.message}
                </label>

                <div className="flex flex-wrap gap-2 mb-2.5">
                  {activeQuickBlessings.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setPersonalMessage(preset)}
                      className="text-left text-[11px] font-gu-sans px-3 py-1.5 rounded-full bg-[#FFFDF8] border border-[#C5A46D]/60 text-[#641E32] hover:bg-[#E5D2A4]/30 transition-colors cursor-pointer"
                    >
                      + {preset}
                    </button>
                  ))}
                </div>

                <textarea
                  id="rsvp-message"
                  name="personalMessage"
                  rows={3}
                  value={personalMessage}
                  onChange={(e) => setPersonalMessage(e.target.value)}
                  placeholder={
                    lang === 'sa'
                      ? sanskritRsvpCopy.messagePlaceholder
                      : 'Write your heartfelt blessings, memories, or a fun wedding wish for Parth & Vidhi...'
                  }
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#C5A46D]/60 text-sm text-[#49302D] focus:outline-none focus:ring-2 focus:ring-[#641E32]/40 resize-none"
                />
              </div>

              <div className="pt-2 text-center">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-9 py-4 rounded-full royal-gold-foil text-[#2C1814] font-display text-xs font-bold tracking-[0.2em] uppercase shadow-lg hover:brightness-105 disabled:opacity-60 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? t.submitting : t.submit}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
