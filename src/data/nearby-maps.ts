import type { NearbyId } from '../content/nearby';

type MapsRecord = {
  placeId?: string;
  url?: string;
  ratingNotShown?: true;
  rating?: { score: number; count: number };
};

// Google Maps listing snapshot checked against the named venue and address.
export const mapsCheckedOn = '2026-12-09';
export const nearbyMaps: Partial<Record<NearbyId, MapsRecord>> = {
  'tanjung-ketapang': { placeId: 'ChIJE-YUqj650TERw0mLPb_ZT90', rating: { score: 4.4, count: 417 } },
  'laman-bakau-parit-kassim': { placeId: 'ChIJUYrB2ySx0TERnVudDWkOJGI', rating: { score: 4.6, count: 153 } },
  'pantai-leka': { url: 'https://www.google.com/maps?cid=14944753387160940582', rating: { score: 4.1, count: 1150 } },
  'bukit-kepong-emergency-gallery': { placeId: 'ChIJM6P8EhYr0DERXU3GEaU6F7o', rating: { score: 4.5, count: 1179 } },
  'makam-sultan-alauddin-pagoh': { placeId: 'ChIJ2yMO6XfL0TERytHzbHdbek0', rating: { score: 4.9, count: 47 } },
  'nasuha-herbal-farm': { placeId: 'ChIJ-crMqiG50TERfflGeiMa_DU', rating: { score: 4.3, count: 641 } },
  'muar-art-gallery': { placeId: 'ChIJH1ZWWGq50TERNs5WvNjbTBg', rating: { score: 4.3, count: 491 } },
  'nan-hai-fei-lai': { placeId: 'ChIJzRckqAa50TERueJLpnpCy4Q', rating: { score: 4.0, count: 385 } },
  'sultan-abu-bakar-building': { placeId: 'ChIJVbMtgxq50TERkziSGRjONDA', rating: { score: 4.1, count: 14 } },
  'muar-high-school': { placeId: 'ChIJgevVOcW50TERZRCTKtcM88c', ratingNotShown: true },
  'sultan-ismail-bridge': { placeId: 'ChIJrchjaQS50TERzmBzeF9bADg', rating: { score: 4.5, count: 60 } },
  'maharani-public-market': { placeId: 'ChIJJ9k6G1-40TERhKaOMFb1Ff0', rating: { score: 4.0, count: 607 } },
  'maharani-square': { placeId: 'ChIJi1VZUQS50TER2hXcnfkiiII', rating: { score: 4.2, count: 97 } },
  'bentayan-hawker-centre': { placeId: 'ChIJ4V0vGQe50TERHE-6lQAOkik', rating: { score: 3.9, count: 2189 } },
  'sabak-awor': { placeId: 'ChIJca4s0u240TERzIq9QkLJOoQ', rating: { score: 4.1, count: 2799 } },
  'pantai-seri-menanti': { placeId: 'ChIJz8Kn5Eiv0TERhA4u4VsZrzQ', rating: { score: 4.4, count: 196 } },
  'sawah-sungai-balang': { placeId: 'ChIJE1jUx_Wt0TERiTfHeiPl4Jg', rating: { score: 4.1, count: 16 } },
  'kraton-embah-anang': { placeId: 'ChIJiX1cPGOt0TERbFnZNG8e39w', rating: { score: 4.7, count: 65 } },
  'sungai-gersik-hot-spring': { url: 'https://maps.app.goo.gl/o7rJiQr8kCYTVABN8', rating: { score: 4.0, count: 953 } },
  'dimpian-agro-farm': { placeId: 'ChIJ1c6Oapyt0TER-MDQJYBxsgY', rating: { score: 4.2, count: 193 } },
  'tmiyc-muar': { placeId: 'ChIJfamPQQu50TEREUtnc6JkoAQ', rating: { score: 4.3, count: 14 } },
  'songkok-masood-hussin': { placeId: 'ChIJrYZJo0m50TERCRQh9yJqf50', rating: { score: 4.8, count: 33 } },
  'kopi-434': { url: 'https://maps.google.com/?cid=1706433717179945952', rating: { score: 4.2, count: 3224 } },
  'muar-soup-house': { url: 'https://maps.google.com/?cid=16193764096159440106', rating: { score: 3.9, count: 2520 } },
  'tommistan-cafe': { placeId: 'ChIJKVXeRiuv0TERbEy_cK2LXRU', rating: { score: 4.1, count: 919 } },
  'kedai-kopi-al-saeed': { placeId: 'ChIJpUmDHKC50TERauwOYmkDzaU', rating: { score: 4.2, count: 392 } },
  'libta-coffee': { placeId: 'ChIJCQ_nEki50TER9dPSj_HzCfU', rating: { score: 4.3, count: 538 } },
  'kampung-sarang-buaya': { placeId: 'ChIJwWMmOlCt0TER6VVfFb25SHw', rating: { score: 4.5, count: 2 } },
  'terminal-feri-muar': { placeId: 'ChIJa2b8BAW50TERKWCQSE4vTkU', rating: { score: 4.2, count: 20 } },
  'trinity-presbyterian-church': { placeId: 'ChIJEW7D_bC50TERELIjVhSsmZQ', rating: { score: 4.6, count: 19 } },
  'muar-teochew-association': { placeId: 'ChIJrwoRFwS50TERXQ3H1k6I6_c', rating: { score: 4.3, count: 3 } },
  'fung-seng-bakery': { placeId: 'ChIJd16UJAS50TERHxPCyC8N5jU', rating: { score: 4.1, count: 557 } },
};
