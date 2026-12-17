export type IllustrationKey =
  | 'ganesh'
  | 'mandap'
  | 'mosalu'
  | 'sangeet'
  | 'haldi'
  | 'raas'
  | 'baraat'
  | 'hastmelap'
  | 'bhojan';

export interface WeddingDetails {
  groom: string;
  bride: string;
  groomGujarati: string;
  brideGujarati: string;
  weddingDate: string;
  weddingDateGujarati: string;
  weddingDateShort: string;
  weddingIsoTarget: string; // Asia/Kolkata target for countdown
  tagline: string;
  storyNote: string;
  projectUrl: string;
  brandName: string;
  whatsappShareMessage: string;
}

export interface WeddingEventItem {
  id: string;
  sort_order: number;
  gujarati_title: string;
  english_title: string;
  card_spelling_note?: string;
  date_gujarati: string;
  date_english: string;
  time_gujarati: string;
  time_english: string;
  venue_gujarati: string;
  venue_english: string;
  description_gujarati: string;
  description_english: string;
  illustration_key: IllustrationKey;
  day_group: 'day1' | 'day2' | 'day3';
  start_iso: string;
  end_iso: string;
}

export interface VenueItem {
  id: string;
  sort_order: number;
  label_gujarati: string;
  label_english: string;
  name_gujarati: string;
  name_english: string;
  address_gujarati: string;
  address_english: string;
  maps_url: string;
  illustration_type: 'palace-plot' | 'temple';
}

export interface FamilyPair {
  left: string;
  right?: string;
}

export interface FamilyData {
  groomLineage: {
    origin: string;
    parents: string;
    name: string;
  };
  brideLineage: {
    origin: string;
    parents: string;
    name: string;
  };
  snehadhin: FamilyPair[];
  swagatotsuk: string[];
  mosalPaksh: FamilyPair[];
  mosalKids: string;
  darshanabhilashi: FamilyPair[];
  residence: {
    head: string;
    address: string;
    phones: string[];
  };
}

export interface BhojanData {
  heading: string;
  subHeading: string;
  introText: string;
  inviteLine: string;
  dateTimeGujarati: string;
  dateTimeEnglish: string;
  venueGujarati: string;
  venueEnglish: string;
  tahukoHeading: string;
  tahukoVerse: string;
  tahukoKids: string;
  nimantrakHeading: string;
  nimantrakList: string[];
}

export interface InvitationPage {
  id: string;
  pageNumber: number;
  titleGujarati: string;
  titleEnglish: string;
  imageUrl: string;
  caption: string;
}

export interface GalleryItem {
  id: string;
  sort_order: number;
  title: string;
  title_gujarati: string;
  category: string;
  image_url: string;
  is_active: boolean;
}

export interface MusicAsset {
  id: string;
  title: string;
  instrument_label: string;
  audio_url: string;
  is_active: boolean;
  sort_order: number;
}

export interface RSVPSubmission {
  id: string;
  guest_name: string;
  mobile_number: string;
  guest_count: number;
  attendance: 'accept' | 'decline';
  personal_message: string;
  created_at: string;
}
