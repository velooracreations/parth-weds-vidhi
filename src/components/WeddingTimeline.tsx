import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Clock, MapPin, CalendarPlus } from 'lucide-react';
import { useWeddingData } from '../context/WeddingDataContext';
import { useLanguage } from '../context/LanguageContext';
import { uiText } from '../data/translations';
import { CeremonyIllustration } from './CeremonyIllustrations';
import { invitationSourceText } from '../data/invitationContent';
import {
  sanskritEventsById,
  sanskritInvocations,
  sanskritRsvpCopy,
  toDevanagariDigits,
} from '../data/sanskritData';
import { generateGoogleCalendarUrl } from '../utils/calendar';
import { RoyalDivider } from './RoyalDivider';

gsap.registerPlugin(ScrollTrigger);

export const WeddingTimeline: React.FC = () => {
  const { events } = useWeddingData();
  const { lang } = useLanguage();
  const t = uiText[lang].events;
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!containerRef.current) return;

      const items = gsap.utils.toArray<HTMLElement>('.ceremony-scroll-item', containerRef.current);
      items.forEach((item, idx) => {
        const fromRotateY = idx % 2 === 0 ? -16 : 16;
        gsap.fromTo(
          item,
          {
            opacity: 0,
            y: 40,
            scale: 0.92,
            rotateX: 12,
            rotateY: fromRotateY,
            transformPerspective: 1000,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            rotateY: 0,
            duration: 0.95,
            ease: 'power3.out',
            force3D: true,
            scrollTrigger: {
              trigger: item,
              start: 'top 87%',
              once: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, [events]);

  const day1Events = events.filter((e) => e.day_group === 'day1');
  const day2Events = events.filter((e) => e.day_group === 'day2');
  const day3Events = events.filter((e) => e.day_group === 'day3');

  const renderTimelineGroup = (groupEvents: typeof events, startIdx: number) => (
    <div className="relative">
      {/* Central Royal Antique Gold Spine (Desktop center, Mobile left) */}
      <div
        className="timeline-gold-spine absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#C5A46D]/20 via-[#C5A46D] to-[#C5A46D]/20 md:-translate-x-1/2"
        aria-hidden="true"
      />

      <div className="space-y-8 sm:space-y-10">
        {groupEvents.map((event, idx) => {
          const isLeftOnDesktop = idx % 2 === 0;
          const displayNum = startIdx + idx + 1;
          const saEvent = lang === 'sa' ? sanskritEventsById[event.id] : undefined;
          const primaryTitle =
            lang === 'sa'
              ? saEvent?.title ?? event.gujarati_title
              : lang === 'en'
              ? event.english_title
              : event.gujarati_title;
          const secondaryTitle =
            lang === 'sa'
              ? saEvent?.subtitle ?? ''
              : lang === 'en'
              ? event.gujarati_title
              : event.english_title;
          const descPrimary =
            lang === 'sa'
              ? saEvent?.description ?? event.description_gujarati
              : lang === 'en'
              ? event.description_english
              : event.description_gujarati;
          const descSecondary =
            lang === 'sa' || lang === 'en' ? '' : event.description_english;
          const dateText =
            lang === 'sa'
              ? saEvent?.date ?? event.date_gujarati
              : lang === 'en'
              ? event.date_english
              : event.date_gujarati;
          const timeText =
            lang === 'sa'
              ? saEvent?.time ?? event.time_gujarati
              : lang === 'en'
              ? event.time_english
              : event.time_gujarati;
          const timeBadgeText =
            lang === 'sa'
              ? saEvent?.timeBadge ?? toDevanagariDigits(event.time_gujarati)
              : event.time_english;
          const venueText =
            lang === 'sa'
              ? saEvent?.venue ?? event.venue_gujarati
              : lang === 'en'
              ? event.venue_english
              : event.venue_gujarati;
          const ritualLabel =
            lang === 'sa'
              ? `${sanskritRsvpCopy.ritualPrefix} ${toDevanagariDigits(`0${displayNum}`)}`
              : `Ritual 0${displayNum}`;

          return (
            <div
              key={event.id}
              className={`ceremony-scroll-item relative flex flex-col md:flex-row items-start md:items-center ${
                isLeftOnDesktop ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Content Half */}
              <div className="w-full md:w-1/2 pl-16 md:pl-0 md:px-10">
                <article className="p-6 rounded-t-[40px] rounded-b-2xl bg-white/55 backdrop-blur-md border border-white/80 ring-1 ring-[#C5A46D]/45 shadow-[0_18px_42px_rgba(73,48,45,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] hover:bg-white/70 hover:border-[#C5A46D] transition-all duration-300">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-display text-[10px] uppercase tracking-[0.24em] text-[#8F6B35] font-bold">
                        {ritualLabel}
                      </span>
                      <h4 className="font-gu-serif text-2xl font-bold text-[#641E32] mt-0.5">
                        {primaryTitle}
                      </h4>
                      <p className="font-display text-xs uppercase tracking-[0.16em] text-[#49302D]/75 font-semibold">
                        {secondaryTitle}
                      </p>
                    </div>

                    <span className="px-3 py-1 rounded-full bg-[#641E32] text-[#E5D2A4] font-gu-sans text-xs font-bold shrink-0">
                      {timeBadgeText}
                    </span>
                  </div>

                  <p className="mt-3 font-gu-sans text-xs sm:text-sm text-[#49302D] leading-relaxed">
                    {descPrimary}
                  </p>
                  {descSecondary && (
                    <p className="mt-1 text-xs text-[#49302D]/75 italic">
                      {descSecondary}
                    </p>
                  )}

                  <div className="mt-4 pt-3 border-t border-[#E8DCC8] space-y-1.5 text-xs font-gu-sans text-[#49302D]">
                    <p className="flex items-center gap-2 font-semibold">
                      <Calendar className="w-3.5 h-3.5 text-[#641E32] shrink-0" />
                      <span>{dateText}</span>
                    </p>
                    <p className="flex items-center gap-2 font-bold text-[#641E32]">
                      <Clock className="w-3.5 h-3.5 text-[#641E32] shrink-0" />
                      <span>{timeText}</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#641E32] shrink-0 mt-0.5" />
                      <span>{venueText}</span>
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E8DCC8]/70">
                    <a
                      href={generateGoogleCalendarUrl({
                        title: `Parth & Vidhi — ${event.english_title} (${event.gujarati_title})`,
                        description: `${event.description_english} | ${event.gujarati_title} - ${event.time_gujarati}`,
                        location: event.venue_english,
                        startDate: event.start_iso,
                        endDate: event.end_iso,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 whitespace-nowrap text-[11px] font-display font-bold uppercase tracking-[0.16em] text-[#641E32] hover:text-[#8F6B35] transition-colors"
                    >
                      <CalendarPlus className="w-3.5 h-3.5 shrink-0" />
                      <span>{t.addToCal}</span>
                    </a>
                  </div>
                </article>
              </div>

              {/* Central Illustrated Medallion Marker */}
              <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#FFF9EF] border-2 border-[#C5A46D] shadow-lg flex items-center justify-center z-10">
                <CeremonyIllustration type={event.illustration_key} className="w-10 h-10 sm:w-12 sm:h-12" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <section
      id="events"
      ref={containerRef}
      className="py-20 sm:py-28 px-4 sm:px-6 bg-gradient-to-b from-[#F7EEDF] via-[#FBF4E8] to-[#F4E8D6] text-[#49302D] relative overflow-hidden"
    >
      {/* Soft Pastel Ambient Light Orbs for Glassmorphism Refraction */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(197,164,109,0.22)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-24 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(100,30,50,0.12)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(23,59,67,0.12)_0%,transparent_70%)]"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <p className="font-display text-xs uppercase tracking-[0.34em] text-[#641E32] font-semibold">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-[#641E32]">
            {t.heading}
          </h2>
          <RoyalDivider tone="gold-on-ivory" label={t.divider} />
          <p className="mt-1 font-gu-sans text-xs sm:text-sm text-[#49302D]/85 max-w-2xl mx-auto">
            {lang === 'sa'
              ? sanskritInvocations.vakratunda
              : invitationSourceText.invocations.vakratunda}
          </p>
        </div>

        {/* Day 1 */}
        <div className="mb-16">
          <div className="max-w-3xl mx-auto mb-10 text-center py-4 px-6 rounded-full bg-[#641E32]/85 backdrop-blur-md text-[#FFF9EF] border border-[#E5D2A4]/60 shadow-[0_14px_34px_rgba(100,30,50,0.25),inset_0_1px_0_rgba(255,255,255,0.2)]">
            <span className="block font-display text-[11px] uppercase tracking-[0.25em] text-[#E5D2A4]">
              {t.day1Title}
            </span>
            <h3 className="font-gu-serif text-sm sm:text-lg font-semibold mt-0.5">
              {t.day1Sub}
            </h3>
          </div>

          {renderTimelineGroup(day1Events, 0)}
        </div>

        {/* Day 2 */}
        <div className={day3Events.length > 0 ? 'mb-16' : ''}>
          <div className="max-w-3xl mx-auto mb-10 text-center py-4 px-6 rounded-full bg-[#173B43]/85 backdrop-blur-md text-[#FFF9EF] border border-[#E5D2A4]/60 shadow-[0_14px_34px_rgba(23,59,67,0.25),inset_0_1px_0_rgba(255,255,255,0.2)]">
            <span className="block font-display text-[11px] uppercase tracking-[0.25em] text-[#E5D2A4]">
              {t.day2Title}
            </span>
            <h3 className="font-gu-serif text-sm sm:text-lg font-semibold mt-0.5">
              {t.day2Sub}
            </h3>
          </div>

          {renderTimelineGroup(day2Events, day1Events.length)}
        </div>

        {/* Day 3 */}
        {day3Events.length > 0 && (
          <div>
            <div className="max-w-3xl mx-auto mb-10 text-center py-4 px-6 rounded-full bg-[#641E32]/85 backdrop-blur-md text-[#FFF9EF] border border-[#E5D2A4]/60 shadow-[0_14px_34px_rgba(100,30,50,0.25),inset_0_1px_0_rgba(255,255,255,0.2)]">
              <span className="block font-display text-[11px] uppercase tracking-[0.25em] text-[#E5D2A4]">
                {t.day3Title}
              </span>
              <h3 className="font-gu-serif text-sm sm:text-lg font-semibold mt-0.5">
                {t.day3Sub}
              </h3>
            </div>

            {renderTimelineGroup(day3Events, day1Events.length + day2Events.length)}
          </div>
        )}
      </div>
    </section>
  );
};
