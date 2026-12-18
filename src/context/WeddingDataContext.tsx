import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { defaultWeddingDetails } from '../data/weddingDetails';
import { defaultWeddingEvents } from '../data/weddingEvents';
import { defaultVenues } from '../data/venueDetails';
import { defaultFamilyDetails } from '../data/familyDetails';
import { defaultBhojanData, physicalInvitationPages } from '../data/invitationContent';
import { defaultGalleryData, defaultMusicAssets } from '../data/galleryData';
import type {
  WeddingDetails,
  WeddingEventItem,
  VenueItem,
  FamilyData,
  BhojanData,
  InvitationPage,
  GalleryItem,
  MusicAsset,
} from '../types/wedding';

interface WeddingDataContextValue {
  details: WeddingDetails;
  events: WeddingEventItem[];
  venues: VenueItem[];
  family: FamilyData;
  bhojan: BhojanData;
  invitationPages: InvitationPage[];
  gallery: GalleryItem[];
  musicAssets: MusicAsset[];
  supabaseReady: boolean;
  refreshWeddingData: () => Promise<void>;
}

const normalizeMandirText = (text?: string | null) =>
  typeof text === 'string'
    ? text
        .replace(/વાઘીશ મંદિર/g, 'વારાહી મંદિર')
        .replace(/Vaghish Mandir/g, 'Varahi Mandir')
        .replace(/Vaghish\+Mandir/g, 'Varahi+Mandir')
    : text;

const normalizeRecordMandir = <T extends object>(obj: T): T => {
  const out = { ...obj } as Record<string, unknown>;
  for (const key of Object.keys(out)) {
    const val = out[key];
    if (typeof val === 'string') {
      out[key] = normalizeMandirText(val);
    }
  }
  return out as T;
};

const WeddingDataContext = createContext<WeddingDataContextValue | undefined>(undefined);

export const WeddingDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [details, setDetails] = useState<WeddingDetails>(defaultWeddingDetails);
  const [events, setEvents] = useState<WeddingEventItem[]>(defaultWeddingEvents);
  const [venues, setVenues] = useState<VenueItem[]>(defaultVenues);
  const [gallery, setGallery] = useState<GalleryItem[]>(defaultGalleryData);
  const [musicAssets, setMusicAssets] = useState<MusicAsset[]>(defaultMusicAssets);
  const [supabaseReady, setSupabaseReady] = useState(false);

  const refreshWeddingData = useCallback(async () => {
    try {
      // Probe settings table first so uninitialized DB only triggers one lightweight check
      const settingsRes = await supabase.from('pv_wedding_settings').select('key, value');
      if (settingsRes.error) {
        setSupabaseReady(false);
        return;
      }

      setSupabaseReady(true);
      const contentRow = settingsRes.data?.find((r) => r.key === 'invitation_content');
      if (contentRow?.value && typeof contentRow.value === 'object') {
        setDetails((prev) => ({ ...prev, ...(contentRow.value as Partial<WeddingDetails>) }));
      }

      const [eventsRes, venuesRes, galleryRes, musicRes] = await Promise.all([
        supabase.from('pv_wedding_events').select('*').order('sort_order', { ascending: true }),
        supabase.from('pv_wedding_venues').select('*').order('sort_order', { ascending: true }),
        supabase.from('pv_wedding_gallery').select('*').eq('is_active', true).order('sort_order', { ascending: true }),
        supabase.from('pv_wedding_music').select('*').eq('is_active', true).order('sort_order', { ascending: true }),
      ]);

      if (!eventsRes.error && eventsRes.data && eventsRes.data.length > 0) {
        const mappedEvents = eventsRes.data.map((row, idx) =>
          normalizeRecordMandir({
            ...defaultWeddingEvents[idx % defaultWeddingEvents.length],
            ...row,
          })
        );
        const hasDay3 = mappedEvents.some((e) => e.day_group === 'day3');
        if (!hasDay3) {
          const day3Defaults = defaultWeddingEvents.filter((e) => e.day_group === 'day3');
          mappedEvents.push(...day3Defaults);
        }
        setEvents(mappedEvents);
      }

      if (!venuesRes.error && venuesRes.data && venuesRes.data.length > 0) {
        setVenues(
          venuesRes.data.map((row, idx) =>
            normalizeRecordMandir({
              ...defaultVenues[idx % defaultVenues.length],
              ...row,
            })
          )
        );
      }

      if (!galleryRes.error && galleryRes.data && galleryRes.data.length > 0) {
        const filteredGallery = galleryRes.data.filter((row) => {
          const url = String((row as GalleryItem).image_url || '');
          return !url.includes('original-invitation') && !url.includes('palace_entrance.jpg');
        });
        if (filteredGallery.length > 0) {
          const normalized = filteredGallery.map((row) => normalizeRecordMandir(row as GalleryItem));
          const hasPreWedding = normalized.some((item) =>
            item.image_url.includes('parth-vidhi-prewedding.jpg')
          );
          if (!hasPreWedding) {
            normalized.unshift(defaultGalleryData[0]);
          }
          setGallery(normalized);
        }
      }

      if (!musicRes.error && musicRes.data && musicRes.data.length > 0) {
        setMusicAssets(musicRes.data as MusicAsset[]);
      }
    } catch {
      // Fall back silently to verified static invitation data
    }
  }, []);

  useEffect(() => {
    void refreshWeddingData();
  }, [refreshWeddingData]);

  return (
    <WeddingDataContext.Provider
      value={{
        details,
        events,
        venues,
        family: defaultFamilyDetails,
        bhojan: defaultBhojanData,
        invitationPages: physicalInvitationPages,
        gallery,
        musicAssets,
        supabaseReady,
        refreshWeddingData,
      }}
    >
      {children}
    </WeddingDataContext.Provider>
  );
};

export const useWeddingData = (): WeddingDataContextValue => {
  const ctx = useContext(WeddingDataContext);
  if (!ctx) throw new Error('useWeddingData must be used within WeddingDataProvider');
  return ctx;
};
