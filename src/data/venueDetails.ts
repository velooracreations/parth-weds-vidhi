import type { VenueItem } from '../types/wedding';

export const defaultVenues: VenueItem[] = [
  {
    id: 'shubh_sthal',
    sort_order: 1,
    label_gujarati: 'શુભ સ્થળ',
    label_english: 'Venue 01 • Ceremonies & Bhojan Samarambh',
    name_gujarati: 'બંધન પાર્ટી પ્લોટ',
    name_english: 'Bandhan Party Plot',
    address_gujarati: 'ભાવનગર-રાજકોટ રોડ,\nસિહોર, જી. ભાવનગર.',
    address_english: 'Bhavnagar–Rajkot Road, Sihor, Dist. Bhavnagar, Gujarat',
    maps_url:
      'https://www.google.com/maps/search/?api=1&query=Bandhan+Party+Plot+Bhavnagar+Rajkot+Road+Sihor+Bhavnagar',
    illustration_type: 'palace-plot',
  },
  {
    id: 'lagna_sthal',
    sort_order: 2,
    label_gujarati: 'લગ્ન સ્થળ',
    label_english: 'Venue 02 • Sacred Wedding & Hast Melap',
    name_gujarati: 'વાઘીશ મંદિર, તળાજા.',
    name_english: 'Vaghish Mandir, Talaja',
    address_gujarati: 'વાઘીશ મંદિર,\nતળાજા.',
    address_english: 'Vaghish Mandir, Talaja, Dist. Bhavnagar, Gujarat',
    maps_url:
      'https://www.google.com/maps/search/?api=1&query=Vaghish+Mandir+Talaja+Bhavnagar+Gujarat',
    illustration_type: 'temple',
  },
];
