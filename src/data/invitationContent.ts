import type { BhojanData, InvitationPage } from '../types/wedding';

export const invitationSourceText = {
  invocations: {
    kamlai: '|| શ્રી કમળાઈ માતાય પ્રસન્નોસ્તુ ||',
    ganesh: '|| શ્રી ગણેશાય નમોસ્તુભ્યમ્ ||',
    ganeshShort: '|| શ્રી ગણેશાય નમઃ ||',
    khandiya: '|| શ્રી ખાંડીયા દાદા પ્રસન્નોસ્તુ ||',
    vakratunda: '|| વક્રતુંડ મહાકાય સુર્યકોટી સમપ્રભ નિર્વિઘ્નમ્ કુરુ મે દેવમ્ સર્વકાર્યેષુ સર્વદા ||',
  },
  frontCard: {
    heading: 'શુભ વિવાહ',
    sang: 'સંગ',
    monogram: 'P & V',
    groom: 'ચિ. પાર્થ',
    bride: 'ચિ. વિધિ',
    day: 'ગુરૂવાર',
    dateNumber: '૨૮',
    month: 'જાન્યુઆરી',
    year: '૨૦૨૭',
    guestPrompt: 'સ્નેહી શ્રી,',
    nimantrakLabel: 'નિમંત્રક',
  },
  mainCard: {
    heading: 'મંગલ રૂડા અવસરો',
    prayerVerse:
      '|| રાખી તુજમાં વિશ્વાસ શુભ કાર્ય આરંભું છું. પાર પાડજો માં કમળાઈ એવું હું તમને પ્રાર્થું છું. ||',
    salutation: 'સ્નેહી સ્વજન શ્રી,',
    openingBlessing:
      'સહર્ષ ખુશાલી સાથે જણાવવાનું કે અમારા ઈષ્ટદેવ શ્રી ખાંડીયા દાદા તથા કુળ દેવી શ્રી કમળાઈ માતાજીની અસીમ કૃપા થી',
    groomParentLine:
      'ખંડેરા નિવાસી હાલ સિહોર અ.સૌ. બીનાબેન તથા પંકજભાઈ પોપટલાલ રાજયગુરૂ ના સુપુત્ર',
    sangeVivahSanskar: 'સંગે વિવાહ સંસ્કાર',
    brideOrigin: 'સનખડા નિવાસી',
    closingInvitationParagraph:
      'અ.સૌ. નયનાબેન તથા મહાદેવભાઈ કાંતિલાલ જોષી ની સુપુત્રી સાથે સંવત ૨૦૮૩ પોષ વદ-૭ ને ગુરૂવાર, તા. ૨૮-૦૧-૨૦૨૭ ના શુભદિને નિર્ધાર્યા છે. તો આ શુભ પ્રસંગે રેશમની ગાંઠે વેદોક્ત મંત્ર સાથે અગ્નિ ની સાક્ષીએ ચોરી નાં ચાર ફેરા ફરી વિધાતાએ ઘડેલી ઘડી નવદંપતિને અંતરના શુભ આશિષ આપવા પધારી શોભામાં અભી વૃધ્ધી કરશોજી',
    niwasLabel: 'નિવાસ સ્થાન',
  },
};

export const defaultBhojanData: BhojanData = {
  heading: 'ભોજન સમારંભ',
  subHeading: 'સત્કાર સમારંભ',
  introText:
    'અમારા સુપુત્ર ચિ. પાર્થ સંગ અ.સૌ. વિધિ ના શુભ લગ્ન પ્રસંગે યોજાયેલા સત્કાર સમારંભ માં આપની ઉપસ્થિતી અમારા રાજયગુરૂ પરિવાર નુ અનોખુ ગૌરવ બની રહેશે.',
  inviteLine: 'ચિ. પાર્થ ના શુભ લગ્ન પ્રસંગે યોજેલ ભોજન સમારંભમાં આપ શ્રી / બંન્ને / સહ કુટુંબ....ને',
  dateTimeGujarati: 'તા. ૨૯-૦૧-૨૦૨૭, શુક્રવાર સાંજ ૭.૦૦ કલાક થી આપના આગમન સુધી જમવા પધારવા હાર્દિક આમંત્રણ છે.',
  dateTimeEnglish: 'Friday, 29 January 2027 • 7:00 PM Onwards',
  venueGujarati: 'સ્થળ :- બંધન પાર્ટી પ્લોટ, સિહોર.',
  venueEnglish: 'Bandhan Party Plot, Bhavnagar–Rajkot Road, Sihor',
  tahukoHeading: 'ટહુકો',
  tahukoVerse:
    'કૃષ્ણ વિના વૃંદાવન સુનુ, ખળખળતા નીર વગર નદી સુની, કોયલના ટહુકા વગર વનરાઈ સુની, મોરના ટહુકા વગર મેઘગર્જના સુની, આપના આગમન વગર અમારો અવસર સુનો.,',
  tahukoKids: 'લાડલી વૃંદા તથા, ઓમ, હર્ષિવ, મહાંશ, ધૈર્ય, યથાર્થ, નીત્યાંશ, દેવરાજ, ધ્વનીત..',
  nimantrakHeading: 'નિમંત્રક',
  nimantrakList: [
    'ગં.સ્વ. કાંતાબેન પોપટલાલ રાજયગુરૂ',
    'શ્રી પંકજભાઈ પોપટલાલ રાજયગુરૂ',
    'અ.સૌ. બીનાબેન પંકજભાઈ રાજયગુરૂ',
    'ડો. પૂજનભાઈ પંકજભાઈ રાજયગુરૂ',
    'સમગ્ર રાજયગુરૂ પરિવાર',
  ],
};

export const physicalInvitationPages: InvitationPage[] = [
  {
    id: 'page-1',
    pageNumber: 1,
    titleGujarati: 'શુભ વિવાહ',
    titleEnglish: 'Shubh Vivah Front Card',
    imageUrl: '/assets/scanned-card/page-1.jpg',
    caption: 'ચિ. પાર્થ સંગ ચિ. વિધિ — ગુરૂવાર ૨૮ જાન્યુઆરી ૨૦૨૭',
  },
  {
    id: 'page-2',
    pageNumber: 2,
    titleGujarati: 'શાહી કંકોતરી કવર',
    titleEnglish: 'Royal Palace Cover',
    imageUrl: '/assets/scanned-card/page-2.jpg',
    caption: 'Original Physical Wedding Invitation Cover — Royal Elephant Baraat & Rajasthani Palace',
  },
  {
    id: 'page-3',
    pageNumber: 3,
    titleGujarati: 'શાહી હાથી સવારી',
    titleEnglish: 'Royal Elephant Procession',
    imageUrl: '/assets/scanned-card/page-3.jpg',
    caption: 'Traditional Royal Palace Courtyard & Twin Elephant Artwork',
  },
  {
    id: 'page-4',
    pageNumber: 4,
    titleGujarati: 'મંગલ રૂડા અવસરો',
    titleEnglish: 'Main Gujarati Invitation',
    imageUrl: '/assets/scanned-card/page-4.jpg',
    caption: 'કુળદેવી શ્રી કમળાઈ માતાજી, શ્રી ગણેશજી તથા શ્રી ખાંડીયા દાદાના આશીર્વાદ સાથે મુખ્ય આમંત્રણ',
  },
  {
    id: 'page-5',
    pageNumber: 5,
    titleGujarati: 'રાસ-ગરબા ઉત્સવ',
    titleEnglish: 'Raas & Garba Palace Art',
    imageUrl: '/assets/scanned-card/page-5.jpg',
    caption: 'Traditional Gujarati Dancers in the Royal Palace Courtyard',
  },
  {
    id: 'page-6',
    pageNumber: 6,
    titleGujarati: 'માંગલિક પ્રસંગો',
    titleEnglish: 'Ceremony Schedule',
    imageUrl: '/assets/scanned-card/page-6.jpg',
    caption: '૨૭–૨૮ જાન્યુઆરી ૨૦૨૭ ના તમામ માંગલિક પ્રસંગોનું સમયપત્રક — વારાહી મંદિર, તળાજા',
  },
  {
    id: 'page-7',
    pageNumber: 7,
    titleGujarati: 'આશિષ ના અવસર',
    titleEnglish: 'Family Blessings & Lineage',
    imageUrl: '/assets/scanned-card/page-7.jpg',
    caption: 'લિ. સ્નેહાધિન, સ્વાગતોત્સુક, મોસાળ પક્ષ તથા દર્શનાભિલાષી પરિવારજનો',
  },
  {
    id: 'page-8',
    pageNumber: 8,
    titleGujarati: 'મહેંદી અને શૃંગાર',
    titleEnglish: 'Mehendi Palace Art',
    imageUrl: '/assets/scanned-card/page-8.jpg',
    caption: 'Traditional Gujarati Bridal Mehendi & Palace Courtyard Illustration',
  },
  {
    id: 'page-9',
    pageNumber: 9,
    titleGujarati: 'સત્કાર અને ભોજન સમારંભ',
    titleEnglish: 'Satkar & Bhojan Samarambh',
    imageUrl: '/assets/scanned-card/page-9.jpg',
    caption: '૨૯ જાન્યુઆરી ૨૦૨૭, શુક્રવાર — સત્કાર અને ભોજન સમારંભ તથા ટહુકો',
  },
];
