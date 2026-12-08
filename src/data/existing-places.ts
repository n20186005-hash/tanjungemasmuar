import type { TopicId } from '../content/topics';
import { mapSearch } from '../content/nearby';
import type { Locale } from '../i18n/locales';
import { links, place } from './market';

interface PlaceDetails {
  map: string;
  source: string;
  operator?: string;
  arrival?: Record<Locale, string>;
  rating?: Record<Locale, string>;
}

const johor = 'https://tourism.johor.gov.my/wp-content/uploads/2025/10/MUAR.pdf#page=2';
const parkRating = {
  ms: `Google Maps · ${place.ratingValue}/5 daripada 11,758 ulasan · 19 Oktober 2026`,
  en: `Google Maps · ${place.ratingValue}/5 from 11,758 reviews · 19 October 2026`,
  zh: `Google 地图 · ${place.ratingValue}/5（11,758 条评价）· 2026 年 10 月 19 日`,
};

const jetty = {
  map: mapSearch('Jeti Tanjung Emas Muar, Johor'),
  source: links.cruise,
  operator: 'AZ Marine',
  arrival: {
    ms: 'Dari pintu taman, ikut laluan tepi sungai ke jeti dan semak tempat menaiki bot dengan operator.',
    en: 'From the park entrance, follow the waterfront path to the jetty and confirm the boarding point with the operator.',
    zh: '从公园入口沿河边步道前往码头，向运营方确认登船位置。',
  },
};

export const existingPlaceDetails: Partial<Record<TopicId, PlaceDetails>> = {
  jeti: jetty,
  'muar-river-cruise-guide': jetty,
  dataran: {
    map: links.maps,
    source: 'https://mpmuar.gov.my/pelawat/destinasi-menarik',
    operator: 'Majlis Perbandaran Muar',
    rating: parkRating,
  },
  'masjid-jamek-sultan-ibrahim-guide': {
    map: mapSearch('Masjid Jamek Sultan Ibrahim, Jalan Petri, Muar, Johor'),
    source: johor,
    arrival: {
      ms: 'Tetapkan masjid di Jalan Petri sebagai destinasi dan ikut laluan pelawat yang dibenarkan.',
      en: 'Set the mosque on Jalan Petri as your destination and follow permitted visitor access.',
      zh: '把 Jalan Petri 上的苏丹依布拉欣清真寺设为目的地，按访客通行指引前往。',
    },
  },
  'muar-clock-tower-guide': {
    map: mapSearch('Muar Clock Tower, Bandar Maharani, Johor'),
    source: johor,
  },
  'maharani-mural-lane-guide': {
    map: mapSearch('Maharani Mural Lane, Bandar Maharani, Muar, Johor'),
    source: 'https://visitjohor2026.my/region/muar/',
  },
};
