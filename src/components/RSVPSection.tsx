import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CheckCircle2, Send, AlertCircle, Flame } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { royalAudio } from '../utils/royalAudio';
import { trackFootprint } from '../utils/footprintTracker';
import { RoyalDivider } from './RoyalDivider';

export const RSVPSection: React.FC = () => {
  const [guestName, setGuestName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [guestCount, setGuestCount] = useState('2');
  const [attendance, setAttendance] = useState<'accept' | 'decline'>('accept');
  const [personalMessage, setPersonalMessage] = useState('');
  const [diyaLit, setDiyaLit] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleLightDiya = () => {
    if (!diyaLit) {
      setDiyaLit(true);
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
    const digits = mobileNumber.replace(/[^0-9]/g, '');
    const countNum = parseInt(guestCount, 10);

    if (cleanName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (digits.length < 10 || digits.length > 15) {
      setErrorMsg('Please enter a valid 10-to-15 digit mobile number.');
      return;
    }
    if (Number.isNaN(countNum) || countNum < 1 || countNum > 50) {
      setErrorMsg('Number of guests must be between 1 and 50.');
      return;
    }

    setSubmitting(true);
    try {
      const { data, error } = await supabase.rpc('submit_pv_rsvp', {
        p_guest_name: cleanName,
        p_mobile: mobileNumber.trim(),
        p_guest_count: countNum,
        p_attendance: attendance,
        p_message: personalMessage.trim(),
      });

      if (error) {
        if (error.code === 'PGRST202' || error.message?.includes('submit_pv_rsvp')) {
          setErrorMsg(
            'RSVP database is not initialized yet. Please run supabase/schema.sql in your Supabase SQL Editor first.'
          );
        } else {
          setErrorMsg(error.message || 'Unable to submit RSVP. Please try again.');
        }
        return;
      }

      const result = data as { ok?: boolean; error?: string } | null;
      if (!result || !result.ok) {
        setErrorMsg(result?.error || 'Could not record RSVP.');
        return;
      }

      setSubmitted(true);
      trackFootprint('rsvp_submitted');
      if (!diyaLit) setDiyaLit(true);
      void confetti({
        particleCount: 65,
        spread: 80,
        origin: { y: 0.65 },
        colors: ['#C5A46D', '#E5D2A4', '#641E32', '#F59E0B'],
      });
    } catch {
      setErrorMsg('Network error while connecting to Supabase. Please try again.');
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
            RSVP &amp; Digital Blessings
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-[#641E32]">
            Your Presence Is Our Greatest Gift
          </h2>
          <RoyalDivider tone="gold-on-ivory" label="આપની ઉપસ્થિતિ અમારા પ્રસંગની શોભા વધારશે" />
        </div>

        {/* Interactive Signature Cultural Moment: Light a Wishing Diya */}
        <div className="mb-8 flex flex-col items-center text-center">
          <button
            type="button"
            onClick={handleLightDiya}
            aria-pressed={diyaLit}
            className={`group relative px-7 py-4 rounded-full border transition-all duration-300 flex items-center gap-3 cursor-pointer ${
              diyaLit
                ? 'bg-[#641E32] border-[#C5A46D] text-[#E5D2A4] shadow-[0_0_30px_rgba(245,158,11,0.35)]'
                : 'bg-[#FFFDF8] border-[#C5A46D] text-[#641E32] hover:bg-[#641E32]/5 shadow-sm'
            }`}
          >
            <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-[#173B43] text-[#F59E0B]">
              <Flame className={`w-4 h-4 ${diyaLit ? 'animate-pulse fill-amber-400' : 'opacity-65'}`} />
            </span>
            <span className="font-display text-xs font-bold uppercase tracking-[0.18em]">
              {diyaLit
                ? 'Blessing Diya Lit for Parth & Vidhi ✨'
                : 'Tap to Light a Blessing Diya for Parth & Vidhi'}
            </span>
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="royal-stationery-card rounded-3xl p-6 sm:p-10 md:p-12"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center py-8 space-y-4"
            >
              <CheckCircle2 className="w-16 h-16 text-[#173B43] mx-auto" />
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#641E32]">
                Thank You For Your Response!
              </h3>
              <p className="font-gu-serif text-lg text-[#8F6B35]">
                આપના શુભ આશીર્વાદ બદલ હૃદયપૂર્વક આભાર.
              </p>
              <p className="text-sm text-[#49302D] max-w-md mx-auto">
                Your response has been securely recorded for the Rajyaguru &amp; Joshi families.
              </p>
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

              <div>
                <label
                  htmlFor="rsvp-guest-name"
                  className="block font-display text-xs uppercase tracking-[0.18em] font-bold text-[#641E32] mb-2"
                >
                  Guest Name *
                </label>
                <input
                  id="rsvp-guest-name"
                  name="guestName"
                  type="text"
                  autoComplete="name"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Enter your full name / family name"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#C5A46D]/60 text-sm text-[#49302D] focus:outline-none focus:ring-2 focus:ring-[#641E32]/40"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="rsvp-mobile"
                    className="block font-display text-xs uppercase tracking-[0.18em] font-bold text-[#641E32] mb-2"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="rsvp-mobile"
                    name="mobile"
                    type="tel"
                    autoComplete="tel"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="+91 98765 43210"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#C5A46D]/60 text-sm text-[#49302D] focus:outline-none focus:ring-2 focus:ring-[#641E32]/40"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rsvp-count"
                    className="block font-display text-xs uppercase tracking-[0.18em] font-bold text-[#641E32] mb-2"
                  >
                    Number of Guests *
                  </label>
                  <input
                    id="rsvp-count"
                    name="guestCount"
                    type="number"
                    min={1}
                    max={50}
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#C5A46D]/60 text-sm text-[#49302D] focus:outline-none focus:ring-2 focus:ring-[#641E32]/40"
                  />
                </div>
              </div>

              <div>
                <span className="block font-display text-xs uppercase tracking-[0.18em] font-bold text-[#641E32] mb-2">
                  Attendance Confirmation *
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <button
                    type="button"
                    onClick={() => setAttendance('accept')}
                    className={`py-3.5 px-4 rounded-xl border text-xs font-display font-bold uppercase tracking-[0.16em] transition-all cursor-pointer ${
                      attendance === 'accept'
                        ? 'bg-[#641E32] text-[#E5D2A4] border-[#641E32] shadow-md'
                        : 'bg-white text-[#49302D] border-[#C5A46D]/60 hover:border-[#641E32]'
                    }`}
                  >
                    Happily Accept
                  </button>

                  <button
                    type="button"
                    onClick={() => setAttendance('decline')}
                    className={`py-3.5 px-4 rounded-xl border text-xs font-display font-bold uppercase tracking-[0.16em] transition-all cursor-pointer ${
                      attendance === 'decline'
                        ? 'bg-[#173B43] text-[#E5D2A4] border-[#173B43] shadow-md'
                        : 'bg-white text-[#49302D] border-[#C5A46D]/60 hover:border-[#173B43]'
                    }`}
                  >
                    Regretfully Decline
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="rsvp-message"
                  className="block font-display text-xs uppercase tracking-[0.18em] font-bold text-[#641E32] mb-2"
                >
                  Personal Message &amp; Blessings
                </label>
                <textarea
                  id="rsvp-message"
                  name="personalMessage"
                  rows={3}
                  value={personalMessage}
                  onChange={(e) => setPersonalMessage(e.target.value)}
                  placeholder="Write your blessings for Parth & Vidhi..."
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
                  <span>{submitting ? 'Sending...' : 'Send My Response'}</span>
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
