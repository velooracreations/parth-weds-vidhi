import type { GalleryItem, MusicAsset } from '../types/wedding';

export const defaultGalleryData: GalleryItem[] = [
  {
    id: 'art-0',
    sort_order: 0,
    title: 'Parth & Vidhi — Sunset Pre-Wedding',
    title_gujarati: 'પ્રી-વેડિંગ: પાર્થ અને વિધિ',
    category: 'pre-wedding',
    image_url: '/assets/photos/parth-vidhi-prewedding.jpg',
    is_active: true,
  },
  {
    id: 'art-1',
    sort_order: 1,
    title: 'The Royal Elephant Baraat',
    title_gujarati: 'શાહી હાથી સવારી જાન પ્રસ્થાન',
    category: 'royal-artwork',
    image_url: '/assets/illustrations/royal_baraat.jpg',
    is_active: true,
  },
  {
    id: 'art-2',
    sort_order: 2,
    title: 'Raas Ni Ramjhat & Haldi Courtyard',
    title_gujarati: 'રાસ ની રમઝટ અને હલ્દી ઉત્સવ',
    category: 'royal-artwork',
    image_url: '/assets/illustrations/raas_garba.jpg',
    is_active: true,
  },
  {
    id: 'art-3',
    sort_order: 3,
    title: 'Bandhan Party Plot, Sihor',
    title_gujarati: 'શુભ સ્થળ: બંધન પાર્ટી પ્લોટ, સિહોર',
    category: 'royal-artwork',
    image_url: '/assets/illustrations/bandhan_party_plot.jpg',
    is_active: true,
  },
  {
    id: 'art-4',
    sort_order: 4,
    title: 'Varahi Mandir, Talaja',
    title_gujarati: 'લગ્ન સ્થળ: વારાહી મંદિર, તળાજા',
    category: 'royal-artwork',
    image_url: '/assets/illustrations/vaghish_mandir.jpg',
    is_active: true,
  },
  {
    id: 'art-5',
    sort_order: 5,
    title: 'Bhojan Samarambh Royal Thali',
    title_gujarati: 'સત્કાર અને ભોજન સમારંભ',
    category: 'royal-artwork',
    image_url: '/assets/illustrations/bhojan_thali.jpg',
    is_active: true,
  },
];

export const defaultMusicAssets: MusicAsset[] = [
  {
    id: 'custom-wedding-mp3',
    title: 'Wedding Melody',
    instrument_label: 'Custom Wedding Soundtrack',
    audio_url: '/assets/music/Wedding.mp3',
    is_active: true,
    sort_order: 1,
  },
  {
    id: 'default-bollywood-romantic',
    title: 'Bollywood Romantic Instrumental',
    instrument_label: 'Expressive Bansuri • Felt Piano • Warm Strings',
    audio_url: 'synth://bollywood-romantic',
    is_active: true,
    sort_order: 2,
  },
];
