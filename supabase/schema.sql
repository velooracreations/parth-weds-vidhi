-- ============================================================================
-- PARTH WEDS VIDHI — ROYAL WEDDING PORTAL DATABASE SCHEMA
-- Run this script once in your Supabase SQL Editor:
-- https://supabase.com/dashboard/project/zmdraminloemaxpsulwt/sql
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Admin Whitelist Table (Authenticated Supabase Auth users only)
CREATE TABLE IF NOT EXISTS public.pv_wedding_admins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  role text NOT NULL DEFAULT 'admin',
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Seed initial owner/admin emails (create matching auth users in Supabase Authentication)
INSERT INTO public.pv_wedding_admins (email, role)
VALUES
  ('velooracreations@gmail.com', 'owner'),
  ('jaydeepbest@gmail.com', 'admin')
ON CONFLICT (email) DO NOTHING;

CREATE OR REPLACE FUNCTION public.is_pv_wedding_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT auth.role() = 'authenticated'
  AND EXISTS (
    SELECT 1
    FROM public.pv_wedding_admins
    WHERE lower(email) = lower(coalesce(auth.jwt()->>'email', ''))
  );
$$;

-- 2. Private RSVP Table (No public SELECT; only verified admins can read/manage)
CREATE TABLE IF NOT EXISTS public.pv_wedding_rsvps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_name text NOT NULL CHECK (char_length(trim(guest_name)) >= 2),
  mobile_number text NOT NULL,
  normalized_mobile text UNIQUE NOT NULL,
  guest_count integer NOT NULL CHECK (guest_count >= 1 AND guest_count <= 50),
  attendance text NOT NULL CHECK (attendance IN ('accept', 'decline')),
  personal_message text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.pv_wedding_admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pv_wedding_rsvps ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins read admins" ON public.pv_wedding_admins;
CREATE POLICY "Admins read admins" ON public.pv_wedding_admins
  FOR SELECT USING (public.is_pv_wedding_admin());

DROP POLICY IF EXISTS "Admins manage rsvps" ON public.pv_wedding_rsvps;
CREATE POLICY "Admins manage rsvps" ON public.pv_wedding_rsvps
  FOR ALL USING (public.is_pv_wedding_admin())
  WITH CHECK (public.is_pv_wedding_admin());

-- Public validated RSVP submission RPC with duplicate mobile protection
CREATE OR REPLACE FUNCTION public.submit_pv_rsvp(
  p_guest_name text,
  p_mobile text,
  p_guest_count integer,
  p_attendance text,
  p_message text DEFAULT ''
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_clean_name text;
  v_digits text;
  v_id uuid;
BEGIN
  v_clean_name := trim(coalesce(p_guest_name, ''));
  IF char_length(v_clean_name) < 2 THEN
    RETURN jsonb_build_object('ok', false, 'error', 'Please enter a valid guest name (at least 2 characters).');
  END IF;

  v_digits := regexp_replace(coalesce(p_mobile, ''), '[^0-9]', '', 'g');
  IF char_length(v_digits) < 10 OR char_length(v_digits) > 15 THEN
    RETURN jsonb_build_object('ok', false, 'error', 'Please enter a valid 10-to-15 digit mobile number.');
  END IF;

  IF char_length(v_digits) > 10 THEN
    v_digits := right(v_digits, 10);
  END IF;

  IF p_guest_count IS NULL OR p_guest_count < 1 OR p_guest_count > 50 THEN
    RETURN jsonb_build_object('ok', false, 'error', 'Number of guests must be between 1 and 50.');
  END IF;

  IF p_attendance NOT IN ('accept', 'decline') THEN
    RETURN jsonb_build_object('ok', false, 'error', 'Please select Happily Accept or Regretfully Decline.');
  END IF;

  IF EXISTS (SELECT 1 FROM public.pv_wedding_rsvps WHERE normalized_mobile = v_digits) THEN
    RETURN jsonb_build_object('ok', false, 'duplicate', true, 'error', 'An RSVP has already been submitted with this mobile number.');
  END IF;

  INSERT INTO public.pv_wedding_rsvps (
    guest_name,
    mobile_number,
    normalized_mobile,
    guest_count,
    attendance,
    personal_message
  )
  VALUES (
    v_clean_name,
    trim(p_mobile),
    v_digits,
    p_guest_count,
    p_attendance,
    trim(coalesce(p_message, ''))
  )
  RETURNING id INTO v_id;

  RETURN jsonb_build_object(
    'ok', true,
    'id', v_id,
    'message', 'Your RSVP and blessings have been recorded!'
  );
END;
$$;

GRANT EXECUTE ON FUNCTION public.submit_pv_rsvp(text, text, integer, text, text) TO anon, authenticated;

-- 3. CMS Settings Table
CREATE TABLE IF NOT EXISTS public.pv_wedding_settings (
  key text PRIMARY KEY,
  value jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 4. Wedding Ceremonies Table
CREATE TABLE IF NOT EXISTS public.pv_wedding_events (
  id text PRIMARY KEY,
  sort_order integer NOT NULL DEFAULT 0,
  gujarati_title text NOT NULL,
  english_title text NOT NULL,
  date_gujarati text NOT NULL,
  date_english text NOT NULL,
  time_gujarati text NOT NULL,
  time_english text NOT NULL,
  venue_gujarati text NOT NULL,
  venue_english text NOT NULL,
  description_gujarati text NOT NULL DEFAULT '',
  description_english text NOT NULL DEFAULT '',
  illustration_key text NOT NULL,
  day_group text NOT NULL DEFAULT 'day1',
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 5. Wedding Venues Table
CREATE TABLE IF NOT EXISTS public.pv_wedding_venues (
  id text PRIMARY KEY,
  sort_order integer NOT NULL DEFAULT 0,
  label_gujarati text NOT NULL,
  label_english text NOT NULL,
  name_gujarati text NOT NULL,
  name_english text NOT NULL,
  address_gujarati text NOT NULL,
  address_english text NOT NULL,
  maps_url text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 6. Wedding Gallery Table
CREATE TABLE IF NOT EXISTS public.pv_wedding_gallery (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sort_order integer NOT NULL DEFAULT 0,
  title text NOT NULL,
  title_gujarati text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'invitation',
  image_url text NOT NULL,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 7. Wedding Music Assets Table
CREATE TABLE IF NOT EXISTS public.pv_wedding_music (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  instrument_label text NOT NULL,
  audio_url text NOT NULL,
  is_active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.pv_wedding_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pv_wedding_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pv_wedding_venues ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pv_wedding_gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pv_wedding_music ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read settings" ON public.pv_wedding_settings;
CREATE POLICY "Public read settings" ON public.pv_wedding_settings FOR SELECT USING (true);
DROP POLICY IF EXISTS "Admin write settings" ON public.pv_wedding_settings;
CREATE POLICY "Admin write settings" ON public.pv_wedding_settings FOR ALL USING (public.is_pv_wedding_admin()) WITH CHECK (public.is_pv_wedding_admin());

DROP POLICY IF EXISTS "Public read events" ON public.pv_wedding_events;
CREATE POLICY "Public read events" ON public.pv_wedding_events FOR SELECT USING (true);
DROP POLICY IF EXISTS "Admin write events" ON public.pv_wedding_events;
CREATE POLICY "Admin write events" ON public.pv_wedding_events FOR ALL USING (public.is_pv_wedding_admin()) WITH CHECK (public.is_pv_wedding_admin());

DROP POLICY IF EXISTS "Public read venues" ON public.pv_wedding_venues;
CREATE POLICY "Public read venues" ON public.pv_wedding_venues FOR SELECT USING (true);
DROP POLICY IF EXISTS "Admin write venues" ON public.pv_wedding_venues;
CREATE POLICY "Admin write venues" ON public.pv_wedding_venues FOR ALL USING (public.is_pv_wedding_admin()) WITH CHECK (public.is_pv_wedding_admin());

DROP POLICY IF EXISTS "Public read gallery" ON public.pv_wedding_gallery;
CREATE POLICY "Public read gallery" ON public.pv_wedding_gallery FOR SELECT USING (is_active = true OR public.is_pv_wedding_admin());
DROP POLICY IF EXISTS "Admin write gallery" ON public.pv_wedding_gallery;
CREATE POLICY "Admin write gallery" ON public.pv_wedding_gallery FOR ALL USING (public.is_pv_wedding_admin()) WITH CHECK (public.is_pv_wedding_admin());

DROP POLICY IF EXISTS "Public read music" ON public.pv_wedding_music;
CREATE POLICY "Public read music" ON public.pv_wedding_music FOR SELECT USING (is_active = true OR public.is_pv_wedding_admin());
DROP POLICY IF EXISTS "Admin write music" ON public.pv_wedding_music;
CREATE POLICY "Admin write music" ON public.pv_wedding_music FOR ALL USING (public.is_pv_wedding_admin()) WITH CHECK (public.is_pv_wedding_admin());

-- 8. Seed Initial Verified Data
INSERT INTO public.pv_wedding_settings (key, value)
VALUES (
  'invitation_content',
  '{
    "groom": "PARTH",
    "bride": "VIDHI",
    "groomGujarati": "ચિ. પાર્થ",
    "brideGujarati": "ચિ. વિધિ",
    "weddingDate": "28 JANUARY 2027",
    "weddingDateGujarati": "ગુરૂવાર | ૨૮ જાન્યુઆરી ૨૦૨૭",
    "tagline": "Two Souls. One Promise. A Lifetime of Togetherness.",
    "storyNote": "With the divine grace of Shree Khandiya Dada and Kuldevi Shree Kamlai Mataji, the Rajyaguru and Joshi families unite in joy to celebrate the sacred marriage of Parth and Vidhi."
  }'::jsonb
)
ON CONFLICT (key) DO NOTHING;

INSERT INTO public.pv_wedding_venues (id, sort_order, label_gujarati, label_english, name_gujarati, name_english, address_gujarati, address_english, maps_url)
VALUES
  (
    'shubh_sthal',
    1,
    'શુભ સ્થળ',
    'Shubh Sthal (Ceremonies & Reception)',
    'બંધન પાર્ટી પ્લોટ',
    'Bandhan Party Plot',
    'ભાવનગર-રાજકોટ રોડ, સિહોર, જી. ભાવનગર.',
    'Bhavnagar–Rajkot Road, Sihor, Dist. Bhavnagar, Gujarat',
    'https://www.google.com/maps/search/?api=1&query=Bandhan+Party+Plot+Sihor+Bhavnagar+Gujarat'
  ),
  (
    'lagna_sthal',
    2,
    'લગ્ન સ્થળ',
    'Lagna Sthal (Sacred Hast Melap)',
    'વારાહી મંદિર, તળાજા.',
    'Varahi Mandir, Talaja',
    'વારાહી મંદિર, તળાજા, જી. ભાવનગર.',
    'Varahi Mandir, Talaja, Dist. Bhavnagar, Gujarat',
    'https://www.google.com/maps/search/?api=1&query=Varahi+Mandir+Talaja+Bhavnagar+Gujarat'
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.pv_wedding_events (id, sort_order, gujarati_title, english_title, date_gujarati, date_english, time_gujarati, time_english, venue_gujarati, venue_english, description_gujarati, description_english, illustration_key, day_group)
VALUES
  ('ganesh-sthapana', 1, 'ગણેશ સ્થાપના', 'Ganesh Sthapana', 'તા. ૨૭-૦૧-૨૦૨૭ ને બુધવાર, પોષ વદ ૬', 'Wed, 27 January 2027', 'સવારે ૭-૩૦ કલાકે', '7:30 AM', 'શુભ સ્થળે (બંધન પાર્ટી પ્લોટ, સિહોર)', 'Bandhan Party Plot, Sihor', 'વિઘ્નહર્તા શ્રી ગણેશજીની પૂજા સાથે શુભ લગ્ન કાર્યોનો મંગલ આરંભ.', 'Invoking Lord Ganesha for an auspicious, blessed beginning.', 'ganesh', 'day1'),
  ('mandap-muhurat', 2, 'મંડપ મુહૂર્ત', 'Mandap Muhurat', 'તા. ૨૭-૦૧-૨૦૨૭ ને બુધવાર, પોષ વદ ૬', 'Wed, 27 January 2027', 'સવારે ૮-૦૦ કલાકે', '8:00 AM', 'શુભ સ્થળે (બંધન પાર્ટી પ્લોટ, સિહોર)', 'Bandhan Party Plot, Sihor', 'પરંપરાગત મંડપ સ્થાપન અને માંગલિક વિધિ.', 'Sacred erection of the traditional wedding mandap.', 'mandap', 'day1'),
  ('mosalu', 3, 'મોસાળું', 'Mosalu', 'તા. ૨૭-૦૧-૨૦૨૭ ને બુધવાર, પોષ વદ ૬', 'Wed, 27 January 2027', 'સવારે ૧૦-૩૦ કલાકે', '10:30 AM', 'શુભ સ્થળે (બંધન પાર્ટી પ્લોટ, સિહોર)', 'Bandhan Party Plot, Sihor', 'મોસાળ પક્ષના હર્ષભર્યા આગમન અને આશીર્વાદની પરંપરાગત વિધિ.', 'Warm welcome of the maternal family bearing blessings and gifts.', 'mosalu', 'day1'),
  ('sanjna-geet', 4, 'સાંજીનાં ગીત', 'Sanjina Geet', 'તા. ૨૭-૦૧-૨૦૨૭ ને બુધવાર, પોષ વદ ૬', 'Wed, 27 January 2027', 'બપોરે ૩-૩૦ કલાકે', '3:30 PM', 'શુભ સ્થળે (બંધન પાર્ટી પ્લોટ, સિહોર)', 'Bandhan Party Plot, Sihor', 'લોકસંગીત, ઢોલક અને મંગલ લગ્નગીતોની મધુર સંગત.', 'Traditional Gujarati wedding folk songs and dholak melodies.', 'sangeet', 'day1'),
  ('haldi-rasam', 5, 'હલ્દી રસમ', 'Haldi Rasam', 'તા. ૨૭-૦૧-૨૦૨૭ ને બુધવાર, પોષ વદ ૬', 'Wed, 27 January 2027', 'બપોરે ૪-૩૦ કલાકે', '4:30 PM', 'શુભ સ્થળે (બંધન પાર્ટી પ્લોટ, સિહોર)', 'Bandhan Party Plot, Sihor', 'પીળી હળદર અને ફૂલોની વર્ષા સાથે આનંદમય પીઠી રસમ.', 'Joyful turmeric blessings amidst marigolds and family laughter.', 'haldi', 'day1'),
  ('raas-ni-ramjhat', 6, 'રાસ ની રમઝટ', 'Raas Ni Ramjhat', 'તા. ૨૭-૦૧-૨૦૨૭ ને બુધવાર, પોષ વદ ૬', 'Wed, 27 January 2027', 'સાંજે ૮-૦૦ કલાકે', '8:00 PM', 'શુભ સ્થળે (બંધન પાર્ટી પ્લોટ, સિહોર)', 'Bandhan Party Plot, Sihor', 'પરંપરાગત દાંડિયા-રાસ અને ગરબાની રંગીન સાંજ.', 'Vibrant evening of traditional Gujarati Garba and Dandiya Raas.', 'raas', 'day1'),
  ('jan-prayan', 7, 'જાન પ્રસ્થાન', 'Jan Prasthan (Baraat)', 'તા. ૨૮-૦૧-૨૦૨૭ ને ગુરૂવાર, પોષ વદ ૭', 'Thu, 28 January 2027', 'સવારે ૬-૦૦ કલાકે', '6:00 AM', 'શુભ સ્થળે થી તળાજા લગ્ન સ્થળે પ્રસ્થાન', 'Departs Sihor to Talaja', 'શુભ સ્થળે થી વારાહી મંદિર, તળાજા (લગ્ન સ્થળે) શાહી જાન પ્રસ્થાન.', 'Royal groom procession departing from Sihor to Varahi Mandir, Talaja.', 'baraat', 'day2'),
  ('hast-melap', 8, 'હસ્ત મેળાપ', 'Hast Melap', 'તા. ૨૮-૦૧-૨૦૨૭ ને ગુરૂવાર, પોષ વદ ૭', 'Thu, 28 January 2027', 'બપોરે ૧૨-૩૫ કલાકે', '12:35 PM', 'લગ્ન સ્થળ: વારાહી મંદિર, તળાજા.', 'Varahi Mandir, Talaja', 'રેશમની ગાંઠે વેદોક્ત મંત્રો અને અગ્નિની સાક્ષીએ પવિત્ર હસ્ત મેળાપ.', 'The sacred union of hands amidst Vedic chants and the holy fire.', 'hastmelap', 'day2'),
  ('reception-bhojan', 9, 'સત્કાર અને ભોજન સમારંભ', 'Reception & Bhojan Samarambh', 'તા. ૨૯-૦૧-૨૦૨૭ ને શુક્રવાર', 'Fri, 29 January 2027', 'સાંજે ૭-૦૦ કલાક થી આપના આગમન સુધી', '7:00 PM Onwards', 'સ્થળ :- બંધન પાર્ટી પ્લોટ, સિહોર.', 'Bandhan Party Plot, Sihor', 'ચિ. પાર્થ ના શુભ લગ્ન પ્રસંગે યોજેલ સત્કાર અને ભોજન સમારંભમાં આપ શ્રી / બંન્ને / સહ કુટુંબ પધારી અમારા રાજયગુરૂ પરિવારનું ગૌરવ વધારશોજી.', 'Warm reception and traditional Gujarati wedding feast welcoming all family and loved ones.', 'bhojan', 'day3')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.pv_wedding_gallery (sort_order, title, title_gujarati, category, image_url, is_active)
VALUES
  (1, 'Royal Palace Elephant Cover', 'શાહી હાથી સવારી કંકોતરી કવર', 'invitation', '/assets/original-invitation/01-royal-palace-cover.jpeg', true),
  (2, 'Shubh Vivah Front Card', 'શુભ વિવાહ પ્રથમ પાનું', 'invitation', '/assets/original-invitation/02-shubh-vivah-front.jpeg', true),
  (3, 'Mangal Ruda Avasaro', 'મંગલ રૂડા અવસરો', 'invitation', '/assets/original-invitation/03-mangal-ruda-avasaro.jpeg', true),
  (4, 'Mangalik Prasango Schedule', 'માંગલિક પ્રસંગો સમયપત્રક', 'ceremonies', '/assets/original-invitation/04-mangalik-prasango.jpeg', true),
  (5, 'Ashish Na Avasar (Family)', 'આશિષ ના અવસર (પરિવાર)', 'family', '/assets/original-invitation/05-ashish-na-avasar.jpeg', true),
  (6, 'Satkar & Bhojan Samarambh', 'સત્કાર અને ભોજન સમારંભ', 'reception', '/assets/original-invitation/06-satkar-samarambh.jpeg', true)
ON CONFLICT DO NOTHING;

INSERT INTO public.pv_wedding_music (sort_order, title, instrument_label, audio_url, is_active)
VALUES
  (1, 'Wedding Melody', 'Custom Wedding Soundtrack', '/assets/music/Wedding.mp3', true),
  (2, 'Bollywood Romantic Instrumental', 'Expressive Bansuri • Felt Piano • Warm Strings', 'synth://bollywood-romantic', true)
ON CONFLICT DO NOTHING;

-- 9. Storage Bucket for Device Music Uploads in Admin Dashboard
INSERT INTO storage.buckets (id, name, public)
VALUES ('wedding-music', 'wedding-music', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read wedding music" ON storage.objects;
CREATE POLICY "Public read wedding music" ON storage.objects
  FOR SELECT USING (bucket_id = 'wedding-music');

DROP POLICY IF EXISTS "Admin upload wedding music" ON storage.objects;
CREATE POLICY "Admin upload wedding music" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'wedding-music' AND public.is_pv_wedding_admin());

DROP POLICY IF EXISTS "Admin delete wedding music" ON storage.objects;
CREATE POLICY "Admin delete wedding music" ON storage.objects
  FOR DELETE USING (bucket_id = 'wedding-music' AND public.is_pv_wedding_admin());

-- 10. Guest Footprint & Funnel Analytics (Anonymous visit & section engagement tracking)
CREATE TABLE IF NOT EXISTS public.pv_wedding_footprints (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_id text NOT NULL,
  session_id text NOT NULL,
  event_type text NOT NULL,
  section_id text NOT NULL DEFAULT '',
  device_type text NOT NULL DEFAULT 'mobile',
  referrer text NOT NULL DEFAULT 'Direct',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_pv_footprints_created_at
  ON public.pv_wedding_footprints (created_at DESC);

ALTER TABLE public.pv_wedding_footprints ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can log footprint" ON public.pv_wedding_footprints;
CREATE POLICY "Anyone can log footprint" ON public.pv_wedding_footprints
  FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Admins read footprints" ON public.pv_wedding_footprints;
CREATE POLICY "Admins read footprints" ON public.pv_wedding_footprints
  FOR SELECT USING (public.is_pv_wedding_admin());

DROP POLICY IF EXISTS "Admins delete footprints" ON public.pv_wedding_footprints;
CREATE POLICY "Admins delete footprints" ON public.pv_wedding_footprints
  FOR DELETE USING (public.is_pv_wedding_admin());
