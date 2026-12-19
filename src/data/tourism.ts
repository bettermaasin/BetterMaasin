export type TourismCategory = 'faith' | 'nature' | 'events' | 'resorts';

export type TourismProvider = 'city' | 'province' | 'pia';

export interface TourismLink {
  provider: TourismProvider;
  url: string;
}

export interface TourismImage {
  src: string;
  alt: string;
  credit: string;
  sourceUrl: string;
}

export interface TourismAttraction {
  slug: string;
  name: string;
  category: TourismCategory;
  area: string;
  icon: string;
  description: string;
  image?: TourismImage;
  links: TourismLink[];
}

export const cityTourismPage =
  'https://maasincity.gov.ph/index.php/tourism/maasin-city-tourism-website';

export const provinceTourismPage =
  'https://southernleyte.gov.ph/maasin-city/maasin-city-tourism/';

const cityBase = 'https://maasincity.gov.ph/index.php/tourism';
const provinceBase = 'https://southernleyte.gov.ph/maasin-city-tourism';

export const tourismCategories: TourismCategory[] = [
  'faith',
  'nature',
  'events',
  'resorts',
];

export const tourismAttractions: TourismAttraction[] = [
  {
    slug: 'jalleca-hills-shrine',
    name: "The Our Lady of Assumption's Shrine (Jalleca Hills)",
    category: 'faith',
    area: 'Brgy. Abgao',
    icon: 'Mountain',
    description:
      "A hilltop shrine to the 'mom of Maasin'. The Lady of Assumption is illuminated at night and visible from the city pier.",
    image: {
      src: '/images/tourism/jalleca-hills-shrine.jpg',
      alt: "The Our Lady of Assumption's Shrine (Jalleca Hills) in Maasin City",
      credit: 'Province of Southern Leyte',
      sourceUrl:
        'https://southernleyte.gov.ph/maasin-city-tourism/the-our-lady-of-assumptions-shrine/',
    },
    links: [
      { provider: 'city', url: `${cityBase}/38-jalleca` },
      {
        provider: 'province',
        url: `${provinceBase}/the-our-lady-of-assumptions-shrine/`,
      },
    ],
  },
  {
    slug: 'monte-cueva-shrine',
    name: 'Monte Cueva Shrine',
    category: 'faith',
    area: '2 km from City proper',
    icon: 'Gem',
    description:
      'A 30-foot Marian icon overlooks the Via Crucis, with a chapel inside the cave marked by the three red drops beneath the Piet\u00e0.',
    image: {
      src: '/images/tourism/monte-cueva-shrine.jpg',
      alt: 'Monte Cueva Shrine in Maasin City',
      credit: 'Province of Southern Leyte',
      sourceUrl:
        'https://southernleyte.gov.ph/maasin-city-tourism/monte-cueva-shrine-2/',
    },
    links: [
      { provider: 'city', url: `${cityBase}/16-monte-cueva` },
      { provider: 'province', url: `${provinceBase}/monte-cueva-shrine-2/` },
    ],
  },
  {
    slug: 'st-francis-xavier-shrine',
    name: 'St. Francis Xavier Shrine',
    category: 'faith',
    area: 'City proper',
    icon: 'Church',
    description:
      "A pilgrimage shrine known locally for the 'panaad' tradition.",
    image: {
      src: '/images/tourism/st-francis-xavier-shrine.jpg',
      alt: 'St. Francis Xavier Shrine in Maasin City',
      credit: 'Province of Southern Leyte',
      sourceUrl:
        'https://southernleyte.gov.ph/maasin-city-tourism/st-francis-xavier-shrine/',
    },
    links: [
      {
        provider: 'province',
        url: `${provinceBase}/st-francis-xavier-shrine/`,
      },
    ],
  },
  {
    slug: 'noahs-ark-replica',
    name: "Noah's Ark Replica (Hilltop Ark)",
    category: 'faith',
    area: 'Brgy. Hanginan',
    icon: 'Ship',
    description:
      "A hilltop replica of Noah's Ark in Barangay Hanginan offering a 360-degree view of the mountains and sea, part of the city's 'City of Faith' branding.",
    image: {
      src: '/images/tourism/noahs-ark-replica.jpg',
      alt: "Noah's Ark replica in Barangay Hanginan, Maasin City",
      credit: 'Philippine Information Agency (PIA)',
      sourceUrl:
        'https://mirror.pia.gov.ph/features/noahs-ark-replica-in-southern-leyte-invites-tourists-for-physical-spiritual-journey/',
    },
    links: [
      {
        provider: 'pia',
        url: 'https://mirror.pia.gov.ph/features/noahs-ark-replica-in-southern-leyte-invites-tourists-for-physical-spiritual-journey/',
      },
    ],
  },
  {
    slug: 'cathedral-of-the-assumption',
    name: 'The Cathedral of Our Lady of the Assumption of Maasin',
    category: 'faith',
    area: 'City proper',
    icon: 'Landmark',
    description:
      "Seat of the Diocese of Maasin and the heart of the city's faith heritage.",
    image: {
      src: '/images/tourism/maasin-cathedral.jpg',
      alt: 'The Cathedral of Our Lady of the Assumption of Maasin',
      credit: 'Province of Southern Leyte',
      sourceUrl:
        'https://southernleyte.gov.ph/maasin-city-tourism/the-cathedral-of-our-lady-of-the-assumption-of-maasin/',
    },
    links: [
      {
        provider: 'province',
        url: `${provinceBase}/the-cathedral-of-our-lady-of-the-assumption-of-maasin/`,
      },
    ],
  },
  {
    slug: 'guinsuhotan-falls-and-cave',
    name: 'Guinsuhotan Falls and Cave',
    category: 'nature',
    area: 'Countryside',
    icon: 'Waves',
    description: "A waterfall and cave tucked in the city's countryside.",
    image: {
      src: '/images/tourism/guinsuhotan-falls.jpg',
      alt: 'Guinsuhotan Falls and Cave in Maasin City',
      credit: 'Province of Southern Leyte',
      sourceUrl:
        'https://southernleyte.gov.ph/maasin-city-tourism/guinsuhotan-falls-and-cave-2/',
    },
    links: [
      { provider: 'city', url: `${cityBase}/17-guinsuhotan` },
      {
        provider: 'province',
        url: `${provinceBase}/guinsuhotan-falls-and-cave-2/`,
      },
    ],
  },
  {
    slug: 'sakay-sakay-festival',
    name: 'Sakay-Sakay Festival',
    category: 'events',
    area: 'City proper',
    icon: 'PartyPopper',
    description:
      'An expression of gratitude and devotion to the \u201CSe\u00F1or Sto. Ni\u00F1o de Maasin\u201D, marked by a lively fluvial procession.',
    image: {
      src: '/images/tourism/maasin-coastal-view.jpg',
      alt: 'Maasin City coastal view (Sakay-Sakay fluvial procession is held along the Maasin coast)',
      credit: 'Patrickroque01 / Wikimedia Commons (CC BY-SA 4.0)',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Maasin_City_proper_coastal_view_(Maasin,_Southern_Leyte;_01-17-2024).jpg',
    },
    links: [
      { provider: 'city', url: cityTourismPage },
      {
        provider: 'province',
        url: `${provinceBase}/sakay-sakay-festival/`,
      },
    ],
  },
  {
    slug: 'ajonay-festival',
    name: 'Ajonay Festival',
    category: 'events',
    area: 'City proper',
    icon: 'Sparkles',
    description:
      "The Cityhood Anniversary celebration capturing the city's 'ajonay' spirit of cooperation and voluntarism.",
    image: {
      src: '/images/tourism/ajonay-festival.jpg',
      alt: 'Ajonay Festival in Maasin City',
      credit: 'Province of Southern Leyte',
      sourceUrl:
        'https://southernleyte.gov.ph/maasin-city/maasin-city-tourism/ajonay-festival/',
    },
    links: [
      { provider: 'city', url: cityTourismPage },
      { provider: 'province', url: `${provinceBase}/ajonay-festival/` },
    ],
  },
  {
    slug: 'espina-boulevard',
    name: 'Edgarino S. Espina Boulevard',
    category: 'resorts',
    area: 'Seafront',
    icon: 'Sunset',
    description:
      "The city's sunset boulevard, named after former Mayor Edgarino S. Espina - a seashore promenade famous for its afterglow tambay.",
    image: {
      src: '/images/tourism/maasin-coastal-view.jpg',
      alt: 'Maasin City coastal seafront and boulevard area',
      credit: 'Patrickroque01 / Wikimedia Commons (CC BY-SA 4.0)',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Maasin_City_proper_coastal_view_(Maasin,_Southern_Leyte;_01-17-2024).jpg',
    },
    links: [
      { provider: 'city', url: `${cityBase}/39-espina-blvd` },
      {
        provider: 'province',
        url: 'https://southernleyte.gov.ph/maasin-city/maasin-city-tourism/',
      },
    ],
  },
  {
    slug: 'lawis-beach-resort',
    name: 'Lawis Beach Resort',
    category: 'resorts',
    area: 'Brgy. Bilibol',
    icon: 'Waves',
    description: 'A beach resort along the coast of Barangay Bilibol.',
    image: {
      src: '/images/tourism/lawis-beach-resort.jpg',
      alt: 'Lawis Beach Resort in Barangay Bilibol, Maasin City',
      credit: 'Province of Southern Leyte',
      sourceUrl:
        'https://southernleyte.gov.ph/maasin-city-tourism/resorts-and-recreation-facilities/',
    },
    links: [
      {
        provider: 'province',
        url: `${provinceBase}/resorts-and-recreation-facilities/`,
      },
    ],
  },
  {
    slug: 'sofia-beach-resort',
    name: 'Sofia Beach Resort',
    category: 'resorts',
    area: 'Brgy. Bilibol',
    icon: 'Umbrella',
    description: 'A seaside resort in Barangay Bilibol.',
    image: {
      src: '/images/tourism/sofia-beach-resort.jpg',
      alt: 'Sofia Beach Resort in Barangay Bilibol, Maasin City',
      credit: 'Province of Southern Leyte',
      sourceUrl:
        'https://southernleyte.gov.ph/maasin-city-tourism/resorts-and-recreation-facilities/',
    },
    links: [
      {
        provider: 'province',
        url: `${provinceBase}/resorts-and-recreation-facilities/`,
      },
    ],
  },
  {
    slug: 'cacao-mountain-resort',
    name: 'Cacao Mountain Resort',
    category: 'resorts',
    area: 'Brgy. Tagnipa',
    icon: 'TreePalm',
    description: 'A mountain resort high in Barangay Tagnipa.',
    image: {
      src: '/images/tourism/cacao-mountain-resort.jpg',
      alt: 'Cacao Mountain Resort in Barangay Tagnipa, Maasin City',
      credit: 'Province of Southern Leyte',
      sourceUrl:
        'https://southernleyte.gov.ph/maasin-city-tourism/resorts-and-recreation-facilities/',
    },
    links: [
      {
        provider: 'province',
        url: `${provinceBase}/resorts-and-recreation-facilities/`,
      },
    ],
  },
  {
    slug: 'dongon-hillside-resort',
    name: 'Dongon Hillside Resort',
    category: 'resorts',
    area: 'Brgy. Dongon',
    icon: 'Sunset',
    description: 'A hillside resort overlooking the Barangay Dongon area.',
    image: {
      src: '/images/tourism/dongon-hillside-resort.jpg',
      alt: 'Dongon Hillside Resort in Barangay Dongon, Maasin City',
      credit: 'Province of Southern Leyte',
      sourceUrl:
        'https://southernleyte.gov.ph/maasin-city-tourism/resorts-and-recreation-facilities/',
    },
    links: [
      {
        provider: 'province',
        url: `${provinceBase}/resorts-and-recreation-facilities/`,
      },
    ],
  },
  {
    slug: 'libhu-hills-resort',
    name: 'Libhu Hills Resort and Sports Complex',
    category: 'resorts',
    area: 'Brgy. Libhu',
    icon: 'Sunset',
    description: 'A hillside resort and sports complex in Barangay Libhu.',
    image: {
      src: '/images/tourism/libhu-hills-resort.jpg',
      alt: 'Libhu Hills Resort and Sports Complex in Barangay Libhu, Maasin City',
      credit: 'Province of Southern Leyte',
      sourceUrl:
        'https://southernleyte.gov.ph/maasin-city-tourism/resorts-and-recreation-facilities/',
    },
    links: [
      {
        provider: 'province',
        url: `${provinceBase}/resorts-and-recreation-facilities/`,
      },
    ],
  },
];
