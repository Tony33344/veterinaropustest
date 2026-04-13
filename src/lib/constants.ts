export const CLINIC = {
  name: 'Veterinarska klinika Pesnica',
  company: 'MZ Vet d.o.o.',
  address: {
    street: 'Pesnica pri Mariboru 21a',
    city: 'Pesnica pri Mariboru',
    zip: '2211',
    country: 'Slovenia',
  },
  phone: {
    main: '+386 2 654 91 30',
    mainDisplay: '02 654 91 30',
    emergencySmall: '+386 31 606 627',
    emergencySmallDisplay: '031 606 627',
    emergencyLarge: '+386 2 654 91 30',
    emergencyLargeDisplay: '02 654 91 30',
  },
  hours: {
    weekdays: '8:00–12:00, 14:00–19:00',
    saturday: '8:00–13:00',
    sunday: 'Zaprto (dežurna služba)',
  },
  legal: {
    ms: '5948312',
    ddv: 'SI 620 44 613',
    trr: 'SI56 1010 0006 0969 733',
    bank: 'Intesa Sanpaolo',
  },
  coordinates: {
    lat: 46.5761,
    lng: 15.6378,
  },
  founded: 1997,
  url: 'https://www.mzvet.si',
} as const;

export const LOCALES = ['si', 'en', 'de'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'si';

export const SERVICES = [
  { slug: 'male-zivali', icon: 'PawPrint' },
  { slug: 'velike-zivali', icon: 'Beef' },
  { slug: 'ortopedija', icon: 'Bone' },
  { slug: 'kirurgija', icon: 'Scissors' },
  { slug: 'kardiologija', icon: 'HeartPulse' },
  { slug: 'onkologija', icon: 'Ribbon' },
  { slug: 'dermatologija', icon: 'Scan' },
  { slug: 'stomatologija', icon: 'SmilePlus' },
  { slug: 'ddd', icon: 'Bug' },
] as const;

export const TEAM = [
  {
    id: 'gasper',
    name: 'Gašper Trojner',
    title: 'dr. vet. med.',
    role: 'owner',
    joinedYear: 2006,
  },
  {
    id: 'carolin',
    name: 'Carolin Trojner',
    title: 'mag. med. vet.',
    role: 'vet',
    joinedYear: 2012,
  },
  {
    id: 'tomaz',
    name: 'Tomaž Šumenjak',
    title: 'dr. vet. med.',
    role: 'vet',
    joinedYear: 2022,
  },
  {
    id: 'ana',
    name: 'Ana Kikl',
    title: 'dipl. biosist. ing.',
    role: 'technician',
    joinedYear: 2021,
  },
] as const;
