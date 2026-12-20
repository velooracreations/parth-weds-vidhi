import { supabase } from '../lib/supabase';

export type FootprintEventType =
  | 'page_visit'
  | 'intro_completed'
  | 'intro_skipped'
  | 'envelope_opened'
  | 'section_view'
  | 'rsvp_submitted'
  | 'whatsapp_shared'
  | 'diya_lit'
  | 'language_selected'
  | 'session_duration';

export interface FootprintRecord {
  id?: string;
  visitor_id: string;
  session_id: string;
  event_type: FootprintEventType;
  section_id: string;
  device_type: 'mobile' | 'tablet' | 'desktop';
  referrer: string;
  created_at?: string;
}

const VISITOR_KEY = 'pv_visitor_id';
const SESSION_KEY = 'pv_session_id';
const recordedThisSession = new Set<string>();

function randomId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

function getVisitorId(): string {
  try {
    let id = localStorage.getItem(VISITOR_KEY);
    if (!id) {
      id = randomId('v');
      localStorage.setItem(VISITOR_KEY, id);
    }
    return id;
  } catch {
    return randomId('v');
  }
}

function getSessionId(): string {
  try {
    let id = sessionStorage.getItem(SESSION_KEY);
    if (!id) {
      id = randomId('s');
      sessionStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return randomId('s');
  }
}

function detectDeviceType(): 'mobile' | 'tablet' | 'desktop' {
  if (typeof window === 'undefined') return 'desktop';
  const w = window.innerWidth;
  if (w < 640) return 'mobile';
  if (w < 1024) return 'tablet';
  return 'desktop';
}

function parseReferrer(): string {
  if (typeof document === 'undefined') return 'Direct';
  const ref = document.referrer || '';
  if (!ref) return 'Direct';
  const lower = ref.toLowerCase();
  if (lower.includes('whatsapp') || lower.includes('wa.me')) return 'WhatsApp';
  if (lower.includes('instagram')) return 'Instagram';
  if (lower.includes('facebook') || lower.includes('fb.')) return 'Facebook';
  try {
    return new URL(ref).hostname.replace(/^www\./, '');
  } catch {
    return 'Direct';
  }
}

export function trackFootprint(eventType: FootprintEventType, sectionId = ''): void {
  if (typeof window === 'undefined') return;
  if (window.location.pathname === '/admin' || window.location.hash === '#/admin') return;

  const dedupeKey = `${eventType}:${sectionId}`;
  if (recordedThisSession.has(dedupeKey)) return;
  recordedThisSession.add(dedupeKey);

  const payload: FootprintRecord = {
    visitor_id: getVisitorId(),
    session_id: getSessionId(),
    event_type: eventType,
    section_id: sectionId,
    device_type: detectDeviceType(),
    referrer: parseReferrer(),
  };

  void (async () => {
    try {
      await supabase.from('pv_wedding_footprints').insert(payload);
    } catch {
      // Silently ignore if network offline or footprints table not yet created
    }
  })();
}

const OBSERVED_SECTIONS = [
  'home',
  'countdown',
  'our-story',
  'invitation',
  'events',
  'venues',
  'family',
  'bhojan',
  'gallery',
  'rsvp',
];

export function startSectionFootprintObserver(): () => void {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.target.id) {
          trackFootprint('section_view', entry.target.id);
        }
      }
    },
    { threshold: 0.05 }
  );

  OBSERVED_SECTIONS.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });

  return () => observer.disconnect();
}

export function startSessionDurationTracker(): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }
  if (window.location.pathname === '/admin' || window.location.hash === '#/admin') {
    return () => {};
  }

  let visibleStartedAt = document.hidden ? 0 : Date.now();
  let accumulatedMs = 0;

  const flushDuration = () => {
    if (visibleStartedAt > 0) {
      accumulatedMs += Date.now() - visibleStartedAt;
      visibleStartedAt = 0;
    }
    const seconds = Math.min(1800, Math.round(accumulatedMs / 1000));
    if (seconds < 3) return;

    const payload: FootprintRecord = {
      visitor_id: getVisitorId(),
      session_id: getSessionId(),
      event_type: 'session_duration',
      section_id: String(seconds),
      device_type: detectDeviceType(),
      referrer: parseReferrer(),
    };

    void (async () => {
      try {
        await supabase.from('pv_wedding_footprints').insert(payload);
      } catch {
        // Ignore network errors during unload
      }
    })();
  };

  const onVisibilityChange = () => {
    if (document.hidden) {
      flushDuration();
    } else if (visibleStartedAt === 0) {
      visibleStartedAt = Date.now();
    }
  };

  document.addEventListener('visibilitychange', onVisibilityChange);
  window.addEventListener('pagehide', flushDuration);

  return () => {
    document.removeEventListener('visibilitychange', onVisibilityChange);
    window.removeEventListener('pagehide', flushDuration);
  };
}
