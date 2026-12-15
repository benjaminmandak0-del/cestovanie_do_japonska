const images = import.meta.glob<string>('../assets/images/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export function getImage(fileName: string): string {
  return images[`../assets/images/${fileName}`] ?? ''
}

// ---------- Hero ----------
export interface HeroSlide {
  id: string
  image: string
  color: string
}

export const heroSlides: HeroSlide[] = [
  { id: 'japan', image: 'hero-japan.jpg', color: '#3b4a73' },
  { id: 'tokyo', image: 'hero-tokyo.jpg', color: '#1f2a44' },
  { id: 'kyoto', image: 'hero-kyoto.jpg', color: '#8f241d' },
  { id: 'osaka', image: 'hero-osaka.jpg', color: '#2f5d62' },
]

// ---------- Destinácie ----------
export interface Destination {
  id: string
  name: string
  kanji: string
  region: string
  description: string
  season: string
  highlights: string[]
  image: string
  color: string
}

export const destinations: Destination[] = [
  {
    id: 'tokio',
    name: 'Tokio',
    kanji: '東京',
    region: 'Kantó',
    description: 'Metropola, nákupy, jedlo a moderná architektúra.',
    season: 'marec–apríl, október–november',
    highlights: ['Shibuya a priechod Scramble', 'Asakusa a chrám Sensódži', 'Shinjuku'],
    image: 'tokyo.jpg',
    color: '#1f2a44',
  },
  {
    id: 'kjoto',
    name: 'Kjóto',
    kanji: '京都',
    region: 'Kansai',
    description: 'Chrámy, svätyne a tradičné štvrte.',
    season: 'marec–apríl, október–november',
    highlights: ['Fushimi Inari', 'Kinkakudži (Zlatý pavilón)', 'Arašijama a bambusový háj'],
    image: 'kyoto.jpg',
    color: '#8f241d',
  },
  {
    id: 'osaka',
    name: 'Osaka',
    kanji: '大阪',
    region: 'Kansai',
    description: 'Street food, hrad a nočný život.',
    season: 'marec–máj, október–november',
    highlights: ['Dótonbori', 'Hrad Osaka', 'Trh Kuromon'],
    image: 'osaka.jpg',
    color: '#2f5d62',
  },
  {
    id: 'nara',
    name: 'Nara',
    kanji: '奈良',
    region: 'Kansai',
    description: 'Voľne sa túlajúce jelene a veľký chrám Tódaidži.',
    season: 'apríl, október–november',
    highlights: ['Park Nara', 'Chrám Tódaidži', 'Kasuga Taisha'],
    image: 'nara.jpg',
    color: '#6f8460',
  },
  {
    id: 'hirosima',
    name: 'Hirošima',
    kanji: '広島',
    region: 'Čúgoku',
    description: 'Pamätník mieru a neďaleký ostrov Mijadžima.',
    season: 'marec–máj, október–november',
    highlights: ['Pamätný park mieru', 'Ostrov Mijadžima', 'Hrad Hirošima'],
    image: 'hiroshima.jpg',
    color: '#3b4a73',
  },
  {
    id: 'sapporo',
    name: 'Sapporo',
    kanji: '札幌',
    region: 'Hokkaidó',
    description: 'Zimné festivaly, pivo a príroda Hokkaida.',
    season: 'jún–september, február',
    highlights: ['Park Odori', 'Múzeum piva Sapporo', 'Hora Moiwa'],
    image: 'sapporo.jpg',
    color: '#4a6d8c',
  },
]

// ---------- Galéria ----------
export interface GalleryItem {
  id: string
  title: string
  city: 'tokio' | 'kjoto' | 'osaka' | 'ine'
  image: string
  color: string
}

export const galleryItems: GalleryItem[] = [
  { id: 'fushimi', title: 'Fushimi Inari', city: 'kjoto', image: 'gallery-fushimi-inari.jpg', color: '#3b4a73' },
  { id: 'shibuya', title: 'Shibuya', city: 'tokio', image: 'gallery-shibuya.jpg', color: '#c8372d' },
  { id: 'sakura', title: 'Sakura', city: 'ine', image: 'gallery-sakura.jpg', color: '#d98ba0' },
  { id: 'nara', title: 'Nara', city: 'ine', image: 'gallery-nara.jpg', color: '#1f2a44' },
  { id: 'bambus', title: 'Bambusový háj', city: 'kjoto', image: 'gallery-bamboo.jpg', color: '#6f8460' },
  { id: 'shinjuku', title: 'Shinjuku', city: 'tokio', image: 'gallery-shinjuku.jpg', color: '#1f2a44' },
  { id: 'asakusa', title: 'Asakusa', city: 'tokio', image: 'gallery-asakusa.jpg', color: '#8f241d' },
  { id: 'dotonbori', title: 'Dótonbori', city: 'osaka', image: 'gallery-dotonbori.jpg', color: '#2f5d62' },
  { id: 'osaka-hrad', title: 'Hrad Osaka', city: 'osaka', image: 'gallery-osaka-castle.jpg', color: '#4a6d8c' },
  { id: 'kinkakudzi', title: 'Kinkakudži', city: 'kjoto', image: 'gallery-kinkakuji.jpg', color: '#b8892d' },
  { id: 'fudzi', title: 'Fudži', city: 'ine', image: 'gallery-fuji.jpg', color: '#3b4a73' },
  { id: 'mijadzima', title: 'Mijadžima', city: 'ine', image: 'gallery-miyajima.jpg', color: '#c8372d' },
]


// ---------- Kedy cestovať ----------
export type SeasonKey = 'jar' | 'leto' | 'jesen' | 'zima'

export interface Season {
  key: SeasonKey
  label: string
  months: string
  text: string
  places: string
}

export const seasons: Season[] = [
  {
    key: 'jar',
    label: 'Jar',
    months: 'marec–máj',
    text: 'Kvitnutie sakúr a príjemné teploty. Koncom apríla a začiatkom mája je Golden Week, plno ľudí a vyššie ceny.',
    places: 'Kjóto, Tokio, Nara',
  },
  {
    key: 'leto',
    label: 'Leto',
    months: 'jún–august',
    text: 'Horúco a vlhko, jún je obdobie dažďov. Festivaly a sezóna výstupov na Fudži.',
    places: 'Hokkaidó, Fudži',
  },
  {
    key: 'jesen',
    label: 'Jeseň',
    months: 'september–november',
    text: 'Farebné lístie, najmä v októbri a novembri. V septembri sú možné tajfúny.',
    places: 'Kjóto, Nikkó, Tokio',
  },
  {
    key: 'zima',
    label: 'Zima',
    months: 'december–február',
    text: 'Chladno a sucho, menej turistov. Lyžovanie a zimné osvetlenia miest.',
    places: 'Hokkaidó, Tokio',
  },
]