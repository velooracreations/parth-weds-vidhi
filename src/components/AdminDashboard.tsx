import React, { useState, useEffect, useCallback } from 'react';
import {
  ArrowLeft,
  Download,
  LogOut,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  Save,
  Copy,
  Check,
  RefreshCw,
  BarChart3,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useWeddingData } from '../context/WeddingDataContext';
import type { FootprintRecord } from '../utils/footprintTracker';
import type {
  RSVPSubmission,
  WeddingEventItem,
  VenueItem,
  GalleryItem,
  MusicAsset,
} from '../types/wedding';

interface AdminDashboardProps {
  onBackToSite: () => void;
}

type AdminTab = 'rsvps' | 'footprints' | 'events' | 'venues' | 'gallery' | 'content' | 'music';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBackToSite }) => {
  const { details, events, venues, gallery, musicAssets, supabaseReady, refreshWeddingData } =
    useWeddingData();

  const [sessionEmail, setSessionEmail] = useState<string | null>(null);
  const [isAdminVerified, setIsAdminVerified] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<AdminTab>('rsvps');
  const [statusMsg, setStatusMsg] = useState('');

  // RSVPs state
  const [rsvps, setRsvps] = useState<RSVPSubmission[]>([]);
  const [footprints, setFootprints] = useState<FootprintRecord[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterAttendance, setFilterAttendance] = useState<'all' | 'accept' | 'decline'>('all');

  // Editable CMS states
  const [editEvents, setEditEvents] = useState<WeddingEventItem[]>(events);
  const [editVenues, setEditVenues] = useState<VenueItem[]>(venues);
  const [editDetails, setEditDetails] = useState(details);
  const [newGalleryTitle, setNewGalleryTitle] = useState('');
  const [newGalleryGuTitle, setNewGalleryGuTitle] = useState('');
  const [newGalleryUrl, setNewGalleryUrl] = useState('');
  const [newMusicTitle, setNewMusicTitle] = useState('');
  const [newMusicInstrument, setNewMusicInstrument] = useState('');
  const [newMusicUrl, setNewMusicUrl] = useState('');
  const [uploadingMusic, setUploadingMusic] = useState(false);
  const [copiedSqlNotice, setCopiedSqlNotice] = useState(false);

  useEffect(() => setEditEvents(events), [events]);
  useEffect(() => setEditVenues(venues), [venues]);
  useEffect(() => setEditDetails(details), [details]);

  const loadRsvps = useCallback(async () => {
    const { data, error } = await supabase
      .from('pv_wedding_rsvps')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) {
      setRsvps(data as RSVPSubmission[]);
    }
  }, []);

  const loadFootprints = useCallback(async () => {
    const { data, error } = await supabase
      .from('pv_wedding_footprints')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(5000);
    if (!error && data) {
      setFootprints(data as FootprintRecord[]);
    }
  }, []);

  const checkSession = useCallback(async () => {
    setAuthLoading(true);
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (session?.user?.email) {
      setSessionEmail(session.user.email);
      const { data: adminRow, error } = await supabase
        .from('pv_wedding_admins')
        .select('email')
        .ilike('email', session.user.email)
        .maybeSingle();

      if (!error && adminRow) {
        setIsAdminVerified(true);
        await Promise.all([loadRsvps(), loadFootprints()]);
      } else {
        setIsAdminVerified(false);
      }
    } else {
      setSessionEmail(null);
      setIsAdminVerified(false);
    }
    setAuthLoading(false);
  }, [loadRsvps, loadFootprints]);

  useEffect(() => {
    void checkSession();
  }, [checkSession]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) {
      setAuthError(error.message);
      return;
    }
    await checkSession();
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSessionEmail(null);
    setIsAdminVerified(false);
    setRsvps([]);
  };

  const notify = (msg: string) => {
    setStatusMsg(msg);
    window.setTimeout(() => setStatusMsg(''), 3500);
  };

  const filteredRsvps = rsvps.filter((r) => {
    const matchesFilter = filterAttendance === 'all' || r.attendance === filterAttendance;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      r.guest_name.toLowerCase().includes(q) ||
      r.mobile_number.toLowerCase().includes(q) ||
      r.personal_message.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  const acceptedGuestTotal = rsvps
    .filter((r) => r.attendance === 'accept')
    .reduce((sum, r) => sum + (r.guest_count || 0), 0);

  const exportRsvpCsv = () => {
    const headers = ['Guest Name', 'Mobile Number', 'Guests', 'Attendance', 'Message', 'Submitted At'];
    const rows = filteredRsvps.map((r) => [
      `"${r.guest_name.replace(/"/g, '""')}"`,
      `"${r.mobile_number}"`,
      String(r.guest_count),
      r.attendance,
      `"${(r.personal_message || '').replace(/"/g, '""')}"`,
      r.created_at,
    ]);
    const csv = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `parth-weds-vidhi-rsvps-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const deleteRsvp = async (id: string) => {
    const { error } = await supabase.from('pv_wedding_rsvps').delete().eq('id', id);
    if (!error) {
      setRsvps((prev) => prev.filter((item) => item.id !== id));
      notify('RSVP record removed.');
    }
  };

  const saveEvents = async () => {
    const { error } = await supabase.from('pv_wedding_events').upsert(
      editEvents.map((ev) => ({
        id: ev.id,
        sort_order: ev.sort_order,
        gujarati_title: ev.gujarati_title,
        english_title: ev.english_title,
        date_gujarati: ev.date_gujarati,
        date_english: ev.date_english,
        time_gujarati: ev.time_gujarati,
        time_english: ev.time_english,
        venue_gujarati: ev.venue_gujarati,
        venue_english: ev.venue_english,
        description_gujarati: ev.description_gujarati,
        description_english: ev.description_english,
        illustration_key: ev.illustration_key,
        day_group: ev.day_group,
      }))
    );
    if (error) {
      notify(`Error saving events: ${error.message}`);
      return;
    }
    await refreshWeddingData();
    notify('Ceremony schedule updated.');
  };

  const saveVenues = async () => {
    const { error } = await supabase.from('pv_wedding_venues').upsert(
      editVenues.map((v) => ({
        id: v.id,
        sort_order: v.sort_order,
        label_gujarati: v.label_gujarati,
        label_english: v.label_english,
        name_gujarati: v.name_gujarati,
        name_english: v.name_english,
        address_gujarati: v.address_gujarati,
        address_english: v.address_english,
        maps_url: v.maps_url,
      }))
    );
    if (error) {
      notify(`Error saving venues: ${error.message}`);
      return;
    }
    await refreshWeddingData();
    notify('Venue details updated.');
  };

  const saveContentSettings = async () => {
    const { error } = await supabase.from('pv_wedding_settings').upsert({
      key: 'invitation_content',
      value: editDetails,
    });
    if (error) {
      notify(`Error saving settings: ${error.message}`);
      return;
    }
    await refreshWeddingData();
    notify('Invitation content settings saved.');
  };

  const addGalleryPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGalleryTitle.trim() || !newGalleryUrl.trim()) return;
    const { error } = await supabase.from('pv_wedding_gallery').insert({
      title: newGalleryTitle.trim(),
      title_gujarati: newGalleryGuTitle.trim(),
      image_url: newGalleryUrl.trim(),
      sort_order: gallery.length + 1,
      category: 'celebrations',
      is_active: true,
    });
    if (error) {
      notify(`Error adding photo: ${error.message}`);
      return;
    }
    setNewGalleryTitle('');
    setNewGalleryGuTitle('');
    setNewGalleryUrl('');
    await refreshWeddingData();
    notify('Gallery photo added.');
  };

  const deleteGalleryPhoto = async (item: GalleryItem) => {
    const { error } = await supabase.from('pv_wedding_gallery').delete().eq('id', item.id);
    if (!error) {
      await refreshWeddingData();
      notify('Gallery photo removed.');
    }
  };

  const addMusicAsset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMusicTitle.trim() || !newMusicUrl.trim()) return;
    const { error } = await supabase.from('pv_wedding_music').insert({
      title: newMusicTitle.trim(),
      instrument_label: newMusicInstrument.trim() || 'Indian Classical',
      audio_url: newMusicUrl.trim(),
      sort_order: musicAssets.length + 1,
      is_active: true,
    });
    if (error) {
      notify(`Error adding music track: ${error.message}`);
      return;
    }
    setNewMusicTitle('');
    setNewMusicInstrument('');
    setNewMusicUrl('');
    await refreshWeddingData();
    notify('Music asset saved.');
  };

  const handleUploadMusicFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingMusic(true);
    try {
      const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
      const { error: uploadError } = await supabase.storage
        .from('wedding-music')
        .upload(safeName, file, { upsert: true, contentType: file.type || 'audio/mpeg' });

      if (uploadError) {
        notify(`Upload failed: ${uploadError.message} (ensure schema.sql storage bucket is created).`);
        return;
      }

      const { data: urlData } = supabase.storage.from('wedding-music').getPublicUrl(safeName);
      const trackTitle = newMusicTitle.trim() || file.name.replace(/\.[^/.]+$/, '');
      const { error: insertError } = await supabase.from('pv_wedding_music').insert({
        title: trackTitle,
        instrument_label: newMusicInstrument.trim() || 'Uploaded From Device',
        audio_url: urlData.publicUrl,
        sort_order: musicAssets.length + 1,
        is_active: true,
      });

      if (insertError) {
        notify(`Uploaded file, but failed saving track: ${insertError.message}`);
        return;
      }

      setNewMusicTitle('');
      setNewMusicInstrument('');
      await refreshWeddingData();
      notify(`"${trackTitle}" uploaded and added to Music Assets!`);
    } finally {
      setUploadingMusic(false);
      e.target.value = '';
    }
  };

  const deleteMusicAsset = async (track: MusicAsset) => {
    const { error } = await supabase.from('pv_wedding_music').delete().eq('id', track.id);
    if (!error) {
      await refreshWeddingData();
      notify('Music track deleted.');
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF9EF] ivory-paper-surface text-[#49302D] p-4 sm:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#C5A46D]/45">
          <div>
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-1.5 text-xs font-display uppercase tracking-[0.2em] text-[#641E32] hover:underline cursor-pointer mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back To Invitation</span>
            </button>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#641E32]">
              Parth Weds Vidhi — Admin Portal
            </h1>
            <p className="text-xs text-[#8F6B35]">
              Veloora Creations • Protected Wedding CMS &amp; Guest Management
            </p>
          </div>

          {sessionEmail && (
            <div className="flex items-center gap-3">
              <span className="text-xs px-3 py-1.5 rounded-full bg-[#173B43] text-[#E5D2A4]">
                {sessionEmail}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#641E32] text-[#641E32] text-xs font-display uppercase tracking-wider hover:bg-[#641E32] hover:text-white transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>

        {/* Setup Warning if Supabase SQL Schema isn't applied yet */}
        {!supabaseReady && (
          <div className="mt-6 p-5 rounded-2xl bg-[#641E32]/10 border border-[#641E32]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs sm:text-sm text-[#641E32]">
              <strong>Database Setup Pending:</strong> Run{' '}
              <code className="px-1.5 py-0.5 rounded bg-white">supabase/schema.sql</code> in your
              Supabase SQL Editor (<code className="text-xs">zmdraminloemaxpsulwt</code>) to activate
              live RSVPs &amp; CMS persistence.
            </div>
            <button
              type="button"
              onClick={() => {
                void navigator.clipboard.writeText(
                  'Open supabase/schema.sql in your repository and execute it inside https://supabase.com/dashboard/project/zmdraminloemaxpsulwt/sql'
                );
                setCopiedSqlNotice(true);
                setTimeout(() => setCopiedSqlNotice(false), 2000);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#641E32] text-[#E5D2A4] text-xs font-semibold shrink-0 cursor-pointer"
            >
              {copiedSqlNotice ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSqlNotice ? 'Copied Path' : 'Setup Instructions'}</span>
            </button>
          </div>
        )}

        {authLoading ? (
          <div className="py-20 text-center font-display text-sm uppercase tracking-widest text-[#641E32]">
            Verifying Protected Session...
          </div>
        ) : !isAdminVerified ? (
          /* Supabase Auth Sign-In Card */
          <div className="max-w-md mx-auto mt-12 royal-stationery-card rounded-3xl p-8">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#641E32] text-[#E5D2A4] mx-auto mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h2 className="font-display text-xl font-bold text-center text-[#641E32]">
              Admin Sign In
            </h2>
            <p className="text-xs text-center text-[#49302D]/80 mt-1 mb-6">
              Sign in with your authorized Supabase admin account.
            </p>

            {sessionEmail && !isAdminVerified && (
              <div className="mb-4 p-3 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-900">
                Signed in as <strong>{sessionEmail}</strong>, which is not listed in{' '}
                <code>pv_wedding_admins</code>.
              </div>
            )}

            {authError && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-300 text-xs text-rose-800">
                {authError}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-xs font-display uppercase tracking-wider text-[#641E32] font-bold mb-1"
                >
                  Admin Email
                </label>
                <input
                  id="admin-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="admin@domain.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#C5A46D]/60 text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-display uppercase tracking-wider text-[#641E32] font-bold mb-1"
                >
                  Password
                </label>
                <input
                  id="admin-password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#C5A46D]/60 text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full royal-gold-foil text-[#2C1814] font-display text-xs font-bold uppercase tracking-[0.18em] shadow-md cursor-pointer"
              >
                Access Dashboard
              </button>
            </form>
          </div>
        ) : (
          /* Authenticated Admin Workspace */
          <div className="mt-8 space-y-6">
            {statusMsg && (
              <div className="p-3.5 rounded-xl bg-[#173B43] text-[#E5D2A4] text-xs font-medium text-center">
                {statusMsg}
              </div>
            )}

            {/* Navigation Tabs */}
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['rsvps', 'RSVP Responses'],
                  ['footprints', 'Guest Footprints'],
                  ['events', 'Ceremonies'],
                  ['venues', 'Venues'],
                  ['gallery', 'Gallery'],
                  ['content', 'Invitation Content'],
                  ['music', 'Music Assets'],
                ] as [AdminTab, string][]
              ).map(([tabId, label]) => (
                <button
                  key={tabId}
                  type="button"
                  onClick={() => setActiveTab(tabId)}
                  className={`px-4 py-2 rounded-full text-xs font-display font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    activeTab === tabId
                      ? 'bg-[#641E32] text-[#E5D2A4]'
                      : 'bg-white border border-[#C5A46D]/50 text-[#49302D] hover:bg-[#E8DCC8]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* TAB 2: GUEST FOOTPRINTS & JOURNEY ANALYTICS */}
            {activeTab === 'footprints' && (() => {
              const uniqueVisitors = new Set(footprints.map((f) => f.visitor_id)).size;
              const uniqueSessions = new Set(footprints.map((f) => f.session_id)).size;
              const gateOpened = new Set(
                footprints.filter((f) => f.event_type === 'intro_completed').map((f) => f.session_id)
              ).size;
              const introSkipped = new Set(
                footprints.filter((f) => f.event_type === 'intro_skipped').map((f) => f.session_id)
              ).size;
              const envelopeOpened = new Set(
                footprints.filter((f) => f.event_type === 'envelope_opened').map((f) => f.session_id)
              ).size;
              const rsvpCompleted = new Set(
                footprints.filter((f) => f.event_type === 'rsvp_submitted').map((f) => f.session_id)
              ).size;
              const waShared = new Set(
                footprints.filter((f) => f.event_type === 'whatsapp_shared').map((f) => f.session_id)
              ).size;
              const diyaLitCount = new Set(
                footprints.filter((f) => f.event_type === 'diya_lit').map((f) => f.session_id)
              ).size;

              // Preferred language per session (latest selection wins if switched)
              const sessionLangMap = new Map<string, string>();
              [...footprints]
                .filter((f) => f.event_type === 'language_selected' && f.section_id)
                .sort((a, b) => (a.created_at || '').localeCompare(b.created_at || ''))
                .forEach((f) => {
                  sessionLangMap.set(f.session_id, f.section_id);
                });
              const langCounts = [
                { code: 'gu', label: 'ગુજરાતી (Gujarati)', count: 0 },
                { code: 'en', label: 'English', count: 0 },
                { code: 'sa', label: 'संस्कृतम् (Sanskrit)', count: 0 },
              ];
              sessionLangMap.forEach((code) => {
                const entry = langCounts.find((l) => l.code === code);
                if (entry) entry.count += 1;
              });
              const totalLangSessions = langCounts.reduce((acc, l) => acc + l.count, 0);
              const topLang = [...langCounts].sort((a, b) => b.count - a.count)[0];

              // Average time spent per session (uses exact session_duration when logged, falls back to event span)
              const sessionSpanMap = new Map<string, { min: number; max: number; reported: number }>();
              footprints.forEach((f) => {
                const ts = f.created_at ? new Date(f.created_at).getTime() : 0;
                const existing = sessionSpanMap.get(f.session_id) || {
                  min: ts || Infinity,
                  max: ts || 0,
                  reported: 0,
                };
                if (ts > 0) {
                  existing.min = Math.min(existing.min, ts);
                  existing.max = Math.max(existing.max, ts);
                }
                if (f.event_type === 'session_duration') {
                  const sec = parseInt(f.section_id, 10);
                  if (!Number.isNaN(sec) && sec > 0) {
                    existing.reported = Math.max(existing.reported, Math.min(1800, sec));
                  }
                }
                sessionSpanMap.set(f.session_id, existing);
              });
              const durationsSec: number[] = [];
              sessionSpanMap.forEach((v) => {
                const spanSec =
                  v.max > v.min && v.min !== Infinity
                    ? Math.min(1800, Math.round((v.max - v.min) / 1000))
                    : 0;
                const best = Math.max(v.reported, spanSec);
                if (best >= 3) durationsSec.push(best);
              });
              const avgSeconds =
                durationsSec.length > 0
                  ? Math.round(durationsSec.reduce((a, b) => a + b, 0) / durationsSec.length)
                  : 0;
              const avgTimeLabel =
                avgSeconds >= 60
                  ? `${Math.floor(avgSeconds / 60)}m ${avgSeconds % 60}s`
                  : avgSeconds > 0
                  ? `${avgSeconds}s`
                  : '—';

              const visitRows = footprints.filter((f) => f.event_type === 'page_visit');
              const deviceCounts = { mobile: 0, tablet: 0, desktop: 0 };
              const referrerMap = new Map<string, number>();
              visitRows.forEach((v) => {
                if (v.device_type === 'mobile') deviceCounts.mobile += 1;
                else if (v.device_type === 'tablet') deviceCounts.tablet += 1;
                else deviceCounts.desktop += 1;
                const ref = v.referrer || 'Direct';
                referrerMap.set(ref, (referrerMap.get(ref) || 0) + 1);
              });

              const funnelSections = [
                { id: 'home', label: 'Hero & Baraat' },
                { id: 'countdown', label: 'Live Countdown' },
                { id: 'our-story', label: 'Our Story (Lineage)' },
                { id: 'invitation', label: 'Royal Envelope Section' },
                { id: 'events', label: 'Ceremony Timeline' },
                { id: 'venues', label: 'Royal Venues' },
                { id: 'family', label: 'Family Blessings' },
                { id: 'bhojan', label: 'Reception / Bhojan' },
                { id: 'gallery', label: 'Moments Gallery' },
                { id: 'rsvp', label: 'RSVP Form' },
              ].map((sec) => {
                const count = new Set(
                  footprints
                    .filter((f) => f.event_type === 'section_view' && f.section_id === sec.id)
                    .map((f) => f.session_id)
                ).size;
                const pct = uniqueSessions > 0 ? Math.round((count / uniqueSessions) * 100) : 0;
                return { ...sec, count, pct };
              });

              const exportFootprintsCsv = () => {
                const header = ['Timestamp', 'VisitorID', 'SessionID', 'EventType', 'Section', 'Device', 'Referrer'];
                const rows = footprints.map((f) => [
                  f.created_at || '',
                  f.visitor_id,
                  f.session_id,
                  f.event_type,
                  f.section_id,
                  f.device_type,
                  f.referrer,
                ]);
                const csv = [header, ...rows]
                  .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
                  .join('\n');
                const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = 'parth-vidhi-footprints.csv';
                link.click();
                URL.revokeObjectURL(url);
              };

              return (
                <div className="royal-stationery-card rounded-2xl p-6 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <BarChart3 className="w-5 h-5 text-[#641E32]" />
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#641E32]">
                          Guest Footprints &amp; Journey Funnel
                        </h3>
                        <p className="text-xs text-[#8F6B35]">
                          Track how many guests open the invite, unlock the gates, and read each section.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void loadFootprints()}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#C5A46D] text-xs font-semibold text-[#641E32] hover:bg-[#FFF9EF] cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Refresh</span>
                      </button>
                      <button
                        type="button"
                        onClick={exportFootprintsCsv}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#173B43] text-[#E5D2A4] text-xs font-semibold cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Export CSV</span>
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          if (
                            !window.confirm(
                              'Reset all Guest Footprints? This will clear all visit & funnel analytics.'
                            )
                          ) {
                            return;
                          }
                          const { error } = await supabase
                            .from('pv_wedding_footprints')
                            .delete()
                            .neq('id', '00000000-0000-0000-0000-000000000000');
                          if (error) {
                            setStatusMsg(`Error resetting footprints: ${error.message}`);
                          } else {
                            setFootprints([]);
                            setStatusMsg('Guest footprints reset to zero.');
                          }
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#641E32] text-[#FFF9EF] text-xs font-semibold hover:bg-[#4A1424] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Reset Footprints</span>
                      </button>
                    </div>
                  </div>

                  {/* Top Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                    <div className="p-4 rounded-xl bg-white border border-[#C5A46D]/40 text-center">
                      <p className="text-2xl font-display font-bold text-[#641E32]">{uniqueVisitors}</p>
                      <p className="text-[11px] uppercase tracking-wider text-[#8F6B35] mt-1">
                        Unique Guests
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-[#C5A46D]/40 text-center">
                      <p className="text-2xl font-display font-bold text-[#173B43]">{uniqueSessions}</p>
                      <p className="text-[11px] uppercase tracking-wider text-[#8F6B35] mt-1">
                        Total Visits
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-amber-300 text-center">
                      <p className="text-2xl font-display font-bold text-amber-700">{avgTimeLabel}</p>
                      <p className="text-[11px] uppercase tracking-wider text-amber-700 mt-1">
                        Avg. Time Spent
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-emerald-200 text-center">
                      <p className="text-2xl font-display font-bold text-emerald-700">
                        {uniqueSessions > 0 ? `${Math.round((gateOpened / uniqueSessions) * 100)}%` : '0%'}
                      </p>
                      <p className="text-[11px] uppercase tracking-wider text-emerald-700 mt-1">
                        Unlocked Gates ({gateOpened})
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-amber-200 text-center col-span-2 sm:col-span-1">
                      <p className="text-2xl font-display font-bold text-amber-700">
                        {uniqueSessions > 0 ? `${Math.round((envelopeOpened / uniqueSessions) * 100)}%` : '0%'}
                      </p>
                      <p className="text-[11px] uppercase tracking-wider text-amber-700 mt-1">
                        Broke Wax Seal ({envelopeOpened})
                      </p>
                    </div>
                  </div>

                  {/* Key Actions, Language Preference & Device Split */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl bg-white border border-[#E8DCC8] space-y-2 text-xs">
                      <p className="font-display font-bold uppercase tracking-wider text-[#641E32]">
                        Key Interactions
                      </p>
                      <div className="flex justify-between py-1 border-b border-[#FFF9EF]">
                        <span>Lit Blessing Lamp (Diya)</span>
                        <span className="font-bold text-amber-600">{diyaLitCount}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-[#FFF9EF]">
                        <span>Skipped Intro</span>
                        <span className="font-bold text-[#641E32]">{introSkipped}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-[#FFF9EF]">
                        <span>Sent Blessing Wishes</span>
                        <span className="font-bold text-emerald-700">{rsvpCompleted}</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span>Clicked WhatsApp Share</span>
                        <span className="font-bold text-[#173B43]">{waShared}</span>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-white border border-[#E8DCC8] space-y-2.5 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-display font-bold uppercase tracking-wider text-[#641E32]">
                          Preferred Language
                        </p>
                        {totalLangSessions > 0 && topLang.count > 0 && (
                          <span className="px-2 py-0.5 rounded-full bg-[#641E32]/10 text-[#641E32] text-[10px] font-bold">
                            Top: {topLang.code.toUpperCase()}
                          </span>
                        )}
                      </div>
                      {totalLangSessions === 0 ? (
                        <p className="text-[#8F6B35] text-[11px] pt-1">
                          Tracking begins from the next guest visit.
                        </p>
                      ) : (
                        <div className="space-y-2">
                          {langCounts.map((l) => {
                            const pct = Math.round((l.count / totalLangSessions) * 100);
                            return (
                              <div key={l.code} className="space-y-1">
                                <div className="flex justify-between text-[11px]">
                                  <span className="font-medium text-[#49302D]">{l.label}</span>
                                  <span className="font-bold text-[#641E32]">
                                    {l.count} ({pct}%)
                                  </span>
                                </div>
                                <div className="h-1.5 rounded-full bg-[#F7EEDF] overflow-hidden">
                                  <div
                                    style={{ width: `${Math.min(100, pct)}%` }}
                                    className="h-full bg-[#641E32] rounded-full transition-all duration-500"
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <div className="p-4 rounded-xl bg-white border border-[#E8DCC8] space-y-2 text-xs">
                      <p className="font-display font-bold uppercase tracking-wider text-[#641E32]">
                        Devices &amp; Sources
                      </p>
                      <div className="flex justify-between py-1 border-b border-[#FFF9EF]">
                        <span>Mobile / Tablet / Desktop</span>
                        <span className="font-bold text-[#49302D]">
                          {deviceCounts.mobile} / {deviceCounts.tablet} / {deviceCounts.desktop}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {Array.from(referrerMap.entries()).map(([src, cnt]) => (
                          <span
                            key={src}
                            className="px-2.5 py-1 rounded-full bg-[#FFF9EF] border border-[#C5A46D]/45 text-[11px] font-medium text-[#641E32]"
                          >
                            {src}: {cnt}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Section-by-Section Scroll Funnel */}
                  <div className="p-4 rounded-xl bg-white border border-[#E8DCC8] space-y-3">
                    <p className="font-display text-xs font-bold uppercase tracking-wider text-[#641E32]">
                      Section-by-Section Guest Reach (Drop-off Funnel)
                    </p>
                    <div className="space-y-2.5">
                      {funnelSections.map((sec) => (
                        <div key={sec.id} className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-medium text-[#49302D]">{sec.label}</span>
                            <span className="font-bold text-[#641E32]">
                              {sec.count} visits ({sec.pct}%)
                            </span>
                          </div>
                          <div className="h-2 rounded-full bg-[#F7EEDF] overflow-hidden">
                            <div
                              style={{ width: `${Math.min(100, sec.pct)}%` }}
                              className="h-full royal-gold-foil rounded-full transition-all duration-500"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* TAB 1: RSVPs */}
            {activeTab === 'rsvps' && (
              <div className="royal-stationery-card rounded-2xl p-6 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-white border border-[#C5A46D]/40">
                    <p className="text-xs uppercase text-[#8F6B35] font-display">Total Responses</p>
                    <p className="text-3xl font-display font-bold text-[#641E32] mt-1">
                      {rsvps.length}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white border border-[#C5A46D]/40">
                    <p className="text-xs uppercase text-[#8F6B35] font-display">
                      Confirmed Headcount
                    </p>
                    <p className="text-3xl font-display font-bold text-[#173B43] mt-1">
                      {acceptedGuestTotal}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white border border-[#C5A46D]/40">
                    <p className="text-xs uppercase text-[#8F6B35] font-display">Declined</p>
                    <p className="text-3xl font-display font-bold text-[#49302D] mt-1">
                      {rsvps.filter((r) => r.attendance === 'decline').length}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="relative flex-1 min-w-[220px]">
                    <Search className="w-4 h-4 text-[#8F6B35] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by name, mobile, or message..."
                      className="w-full pl-10 pr-4 py-2 rounded-xl bg-white border border-[#C5A46D]/50 text-sm"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={filterAttendance}
                      onChange={(e) =>
                        setFilterAttendance(e.target.value as 'all' | 'accept' | 'decline')
                      }
                      className="px-3 py-2 rounded-xl bg-white border border-[#C5A46D]/50 text-xs font-semibold"
                    >
                      <option value="all">All Statuses</option>
                      <option value="accept">Accepted</option>
                      <option value="decline">Declined</option>
                    </select>

                    <button
                      type="button"
                      onClick={() => void loadRsvps()}
                      className="p-2 rounded-xl bg-white border border-[#C5A46D]/50 text-[#641E32] cursor-pointer"
                      aria-label="Refresh RSVPs"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={exportRsvpCsv}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#173B43] text-[#E5D2A4] text-xs font-display uppercase tracking-wider cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Export CSV</span>
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-[#C5A46D]/45 text-[#641E32] font-display uppercase text-[11px]">
                        <th className="py-3 pr-4">Guest Name</th>
                        <th className="py-3 pr-4">Mobile</th>
                        <th className="py-3 pr-4">Guests</th>
                        <th className="py-3 pr-4">Status</th>
                        <th className="py-3 pr-4">Message</th>
                        <th className="py-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredRsvps.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="py-8 text-center text-[#49302D]/70">
                            No RSVP records match your current filter.
                          </td>
                        </tr>
                      ) : (
                        filteredRsvps.map((r) => (
                          <tr key={r.id} className="border-b border-[#E8DCC8]/70">
                            <td className="py-3 pr-4 font-semibold">{r.guest_name}</td>
                            <td className="py-3 pr-4 font-mono text-xs">{r.mobile_number}</td>
                            <td className="py-3 pr-4">{r.guest_count}</td>
                            <td className="py-3 pr-4">
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                                  r.attendance === 'accept'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-rose-100 text-rose-800'
                                }`}
                              >
                                {r.attendance}
                              </span>
                            </td>
                            <td className="py-3 pr-4 max-w-xs truncate">{r.personal_message}</td>
                            <td className="py-3 text-right">
                              <button
                                type="button"
                                onClick={() => void deleteRsvp(r.id)}
                                className="p-1.5 text-rose-700 hover:bg-rose-50 rounded cursor-pointer"
                                aria-label={`Delete RSVP for ${r.guest_name}`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 2: Events */}
            {activeTab === 'events' && (
              <div className="royal-stationery-card rounded-2xl p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold text-[#641E32]">
                    Manage Wedding Ceremonies
                  </h2>
                  <button
                    type="button"
                    onClick={() => void saveEvents()}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full royal-gold-foil text-[#2C1814] font-display text-xs font-bold uppercase cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save All Events</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {editEvents.map((ev, idx) => (
                    <div key={ev.id} className="p-4 rounded-xl bg-white border border-[#C5A46D]/45 space-y-2.5">
                      <input
                        value={ev.gujarati_title}
                        onChange={(e) => {
                          const copy = [...editEvents];
                          copy[idx] = { ...ev, gujarati_title: e.target.value };
                          setEditEvents(copy);
                        }}
                        className="w-full px-3 py-1.5 rounded border border-[#E8DCC8] font-gu-serif font-bold text-sm text-[#641E32]"
                      />
                      <input
                        value={ev.time_gujarati}
                        onChange={(e) => {
                          const copy = [...editEvents];
                          copy[idx] = { ...ev, time_gujarati: e.target.value };
                          setEditEvents(copy);
                        }}
                        className="w-full px-3 py-1.5 rounded border border-[#E8DCC8] font-gu-sans text-xs"
                      />
                      <input
                        value={ev.venue_gujarati}
                        onChange={(e) => {
                          const copy = [...editEvents];
                          copy[idx] = { ...ev, venue_gujarati: e.target.value };
                          setEditEvents(copy);
                        }}
                        className="w-full px-3 py-1.5 rounded border border-[#E8DCC8] font-gu-sans text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: Venues */}
            {activeTab === 'venues' && (
              <div className="royal-stationery-card rounded-2xl p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold text-[#641E32]">
                    Update Venue Information
                  </h2>
                  <button
                    type="button"
                    onClick={() => void saveVenues()}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full royal-gold-foil text-[#2C1814] font-display text-xs font-bold uppercase cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Venues</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {editVenues.map((v, idx) => (
                    <div key={v.id} className="p-5 rounded-xl bg-white border border-[#C5A46D]/45 space-y-3">
                      <p className="text-xs font-display uppercase text-[#8F6B35] font-bold">
                        {v.label_gujarati}
                      </p>
                      <input
                        value={v.name_gujarati}
                        onChange={(e) => {
                          const copy = [...editVenues];
                          copy[idx] = { ...v, name_gujarati: e.target.value };
                          setEditVenues(copy);
                        }}
                        placeholder="Gujarati Venue Name"
                        className="w-full px-3 py-2 rounded border border-[#E8DCC8] font-gu-serif font-bold text-sm"
                      />
                      <textarea
                        rows={2}
                        value={v.address_gujarati}
                        onChange={(e) => {
                          const copy = [...editVenues];
                          copy[idx] = { ...v, address_gujarati: e.target.value };
                          setEditVenues(copy);
                        }}
                        className="w-full px-3 py-2 rounded border border-[#E8DCC8] font-gu-sans text-xs"
                      />
                      <input
                        value={v.maps_url}
                        onChange={(e) => {
                          const copy = [...editVenues];
                          copy[idx] = { ...v, maps_url: e.target.value };
                          setEditVenues(copy);
                        }}
                        placeholder="Google Maps URL"
                        className="w-full px-3 py-2 rounded border border-[#E8DCC8] text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: Gallery */}
            {activeTab === 'gallery' && (
              <div className="royal-stationery-card rounded-2xl p-6 space-y-6">
                <h2 className="font-display text-lg font-bold text-[#641E32]">
                  Manage Gallery Images
                </h2>

                <form onSubmit={addGalleryPhoto} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    value={newGalleryTitle}
                    onChange={(e) => setNewGalleryTitle(e.target.value)}
                    placeholder="Photo Title (English)"
                    required
                    className="px-3 py-2 rounded-xl bg-white border border-[#C5A46D]/50 text-xs"
                  />
                  <input
                    value={newGalleryGuTitle}
                    onChange={(e) => setNewGalleryGuTitle(e.target.value)}
                    placeholder="Photo Title (Gujarati)"
                    className="px-3 py-2 rounded-xl bg-white border border-[#C5A46D]/50 text-xs"
                  />
                  <div className="flex gap-2">
                    <input
                      value={newGalleryUrl}
                      onChange={(e) => setNewGalleryUrl(e.target.value)}
                      placeholder="Image URL (https://... or /assets/...)"
                      required
                      className="flex-1 px-3 py-2 rounded-xl bg-white border border-[#C5A46D]/50 text-xs"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-[#641E32] text-[#E5D2A4] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                </form>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {gallery.map((item) => (
                    <div key={item.id} className="p-3 rounded-xl bg-white border border-[#E8DCC8] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.image_url}
                          alt={item.title}
                          className="w-12 h-12 rounded object-cover shrink-0"
                        />
                        <span className="text-xs font-semibold truncate">{item.title}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => void deleteGalleryPhoto(item)}
                        className="p-1.5 text-rose-700 hover:bg-rose-50 rounded cursor-pointer"
                        aria-label={`Remove ${item.title}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: Content */}
            {activeTab === 'content' && (
              <div className="royal-stationery-card rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold text-[#641E32]">
                    Update Invitation Content
                  </h2>
                  <button
                    type="button"
                    onClick={() => void saveContentSettings()}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full royal-gold-foil text-[#2C1814] font-display text-xs font-bold uppercase cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Content</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">Wedding Date Display</label>
                    <input
                      value={editDetails.weddingDate}
                      onChange={(e) =>
                        setEditDetails({ ...editDetails, weddingDate: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#C5A46D]/50 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Tagline</label>
                    <input
                      value={editDetails.tagline}
                      onChange={(e) => setEditDetails({ ...editDetails, tagline: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#C5A46D]/50 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold mb-1">Family Story Note</label>
                    <textarea
                      rows={3}
                      value={editDetails.storyNote}
                      onChange={(e) =>
                        setEditDetails({ ...editDetails, storyNote: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#C5A46D]/50 text-sm"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB 6: Music */}
            {activeTab === 'music' && (
              <div className="royal-stationery-card rounded-2xl p-6 space-y-5">
                <h2 className="font-display text-lg font-bold text-[#641E32]">
                  Manage Music Assets
                </h2>

                <form onSubmit={addMusicAsset} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    value={newMusicTitle}
                    onChange={(e) => setNewMusicTitle(e.target.value)}
                    placeholder="Track Title (e.g. Royal Shehnai)"
                    required
                    className="px-3 py-2 rounded-xl bg-white border border-[#C5A46D]/50 text-xs"
                  />
                  <input
                    value={newMusicInstrument}
                    onChange={(e) => setNewMusicInstrument(e.target.value)}
                    placeholder="Instruments (e.g. Shehnai, Santoor)"
                    className="px-3 py-2 rounded-xl bg-white border border-[#C5A46D]/50 text-xs"
                  />
                  <div className="flex gap-2">
                    <input
                      value={newMusicUrl}
                      onChange={(e) => setNewMusicUrl(e.target.value)}
                      placeholder="Audio URL (https://...mp3)"
                      required
                      className="flex-1 px-3 py-2 rounded-xl bg-white border border-[#C5A46D]/50 text-xs"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-[#641E32] text-[#E5D2A4] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                </form>

                {/* Upload Music File From Device */}
                <div className="p-4 rounded-xl bg-[#FFFDF8] border border-dashed border-[#C5A46D] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-[#641E32]">Upload Audio From Device</p>
                    <p className="text-[11px] text-[#49302D]/80">
                      Choose an .mp3, .wav, .m4a, or .ogg file from your phone or computer.
                    </p>
                  </div>
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-full royal-gold-foil text-[#2C1814] text-xs font-display font-bold uppercase tracking-wider cursor-pointer shrink-0">
                    <Plus className="w-3.5 h-3.5" />
                    <span>{uploadingMusic ? 'Uploading...' : 'Choose Audio File'}</span>
                    <input
                      type="file"
                      accept="audio/*,.mp3,.wav,.m4a,.ogg"
                      onChange={handleUploadMusicFile}
                      disabled={uploadingMusic}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="space-y-2.5">
                  {musicAssets.map((track) => (
                    <div
                      key={track.id}
                      className="p-3.5 rounded-xl bg-white border border-[#E8DCC8] flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#641E32]">{track.title}</p>
                        <p className="text-xs text-[#8F6B35]">{track.instrument_label}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void deleteMusicAsset(track)}
                        className="p-1.5 text-rose-700 hover:bg-rose-50 rounded cursor-pointer"
                        aria-label={`Delete ${track.title}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
