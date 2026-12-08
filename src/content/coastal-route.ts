import type { Locale } from '../i18n/locales';
import type { TopicContent } from './topics';
import type { NearbyId } from './nearby';

export const coastalRouteId = 'parit-jawa-sungai-balang-pagoh';
export const coastalStops = [
  { id: 'laman-bakau-parit-kassim', minutes: '30–45' },
  { id: 'pantai-leka', minutes: '25–40' },
  { id: 'sawah-sungai-balang', minutes: '15–25' },
  { id: 'makam-sultan-alauddin-pagoh', minutes: '20–30' },
] as const satisfies ReadonlyArray<{ id: NearbyId; minutes: string }>;

export const optionalCoastalStops = ['pantai-seri-menanti', 'kraton-embah-anang', 'nasuha-herbal-farm'] as const satisfies ReadonlyArray<NearbyId>;

export const coastalRoute: Record<Locale, TopicContent> = {
  ms: {
    meta: { title: 'Itinerari Muar: Parit Jawa, Sungai Balang dan Pagoh', description: 'Laluan memandu dari Pantai Leka ke hutan bakau, sawah Sungai Balang dan makam di Kampung Raja, dengan pintu masuk dan cadangan masa.' },
    card: { title: 'Parit Jawa–Sungai Balang–Pagoh', text: 'Laluan sehari dari pantai dan bakau ke sawah dan warisan Pagoh.' },
    kicker: 'Itinerari memandu Muar',
    h1: 'Dari pantai Parit Jawa ke Sungai Balang dan Pagoh',
    lead: 'Bertolak dari Tanjung Emas pada waktu pagi. Mulakan di bakau Parit Kassim, terus ke Pantai Leka dan sawah Sungai Balang, kemudian pandu ke Kampung Raja di Pagoh. Sediakan sehari termasuk perjalanan dan makan tengah hari.',
    facts: [{ label: 'Mula', value: 'Tanjung Emas → Laman Bakau Parit Kassim' }, { label: 'Pengangkutan', value: 'Kereta atau pemandu tempahan' }, { label: 'Akhir', value: 'Kampung Raja, Pagoh' }],
    blocks: [
      { heading: 'Susun pagi dan petang', paragraphs: ['Simpan pin setiap hentian. Tumpukan pagi kepada bakau dan pantai, kemudian singgah di sawah sebelum makan. Selepas makan, naik semula ke arah Pagoh untuk melawat makam di pekarangan masjid. Masa di bawah ialah anggaran lawatan; semak masa pemanduan pada hari bertolak.'] },
      { heading: 'Jika masa terhad', paragraphs: ['Pilih Pantai Leka dan bakau untuk perjalanan separuh hari dari Muar. Jika lawatan ke Pagoh ialah tujuan utama, langkau sawah dan terus ke Kampung Raja selepas Pantai Leka. Jadikan Pantai Seri Menanti hentian tambahan jika hari masih terang.'] },
      { heading: 'Jika hujan atau ada tempahan', paragraphs: ['Langkau laluan papan yang licin atau ditutup dan semak akses masjid sebelum ke makam. Tempah lebih awal jika mahu mengikuti persembahan di Keraton atau aktiviti di ladang Nasuha.'] },
    ],
    faqs: [
      { q: 'Di mana hentian pertama?', a: 'Laman Bakau Parit Kassim di Parit Jawa. Gunakan pin XJ6C+RP dan terus ke Pantai Leka selepas lawatan.' },
      { q: 'Bolehkah seluruh laluan dibuat dengan berjalan kaki?', a: 'Gunakan kereta antara daerah; bahagian berjalan kaki berada di setiap hentian.' },
      { q: 'Hentian mana patut dilangkau jika lewat?', a: 'Langkau sawah jika makam menjadi keutamaan. Pantai Seri Menanti ialah hentian tambahan.' },
      { q: 'Di mana pintu masuk makam?', a: 'Pergi ke Masjid Jamek Kampung Raja di Pagoh. Makam berada dalam pekarangan masjid.' },
      { q: 'Perlukah menempah lebih awal?', a: 'Hubungi pengendali dahulu untuk persembahan Keraton dan aktiviti ladang Nasuha.' },
    ],
  },
  en: {
    meta: { title: 'Muar Driving Itinerary: Parit Jawa, Sungai Balang & Pagoh', description: 'Drive from Pantai Leka through Parit Kassim mangroves and Sungai Balang rice fields to Kampung Raja in Pagoh. Find entrances and suggested stop times.' },
    card: { title: 'Parit Jawa–Sungai Balang–Pagoh', text: 'A day drive from the coast and mangroves to rice fields and Pagoh heritage.' },
    kicker: 'Muar driving itinerary',
    h1: 'From the Parit Jawa coast to Sungai Balang and Pagoh',
    lead: 'Leave Tanjung Emas in the morning. Start at Parit Kassim’s mangroves, then continue to Pantai Leka and Sungai Balang’s rice fields, then drive to Kampung Raja in Pagoh. Allow a full day including road time and lunch.',
    facts: [{ label: 'Start', value: 'Tanjung Emas → Laman Bakau Parit Kassim' }, { label: 'Transport', value: 'Car or booked driver' }, { label: 'Finish', value: 'Kampung Raja, Pagoh' }],
    blocks: [
      { heading: 'Plan your morning and afternoon', paragraphs: ['Save the pin for each stop. Spend the morning at the mangroves and on the coast, then visit the rice fields before lunch. Drive inland towards Pagoh after lunch for the tomb in the mosque grounds. The times below are for visits at each stop. Check driving times on the day.'] },
      { heading: 'If you have less time', paragraphs: ['For a half day from Muar, visit Pantai Leka and the mangroves. If Pagoh is your priority, skip the rice fields and drive straight to Kampung Raja after Pantai Leka. Add Pantai Seri Menanti if you have daylight to spare.'] },
      { heading: 'Rain and advance bookings', paragraphs: ['Skip slippery or closed boardwalk sections and check access at the mosque before visiting the tomb. Book ahead if you want a performance at the Keraton or an activity at Nasuha farm.'] },
    ],
    faqs: [
      { q: 'Where is the first stop?', a: 'Laman Bakau Parit Kassim in Parit Jawa. Use the XJ6C+RP pin and continue to Pantai Leka afterwards.' },
      { q: 'Can I walk the entire route?', a: 'Use a car between the areas and walk at the individual stops.' },
      { q: 'What should I skip if I am running late?', a: 'Skip the rice fields if the tomb is your priority. Pantai Seri Menanti is an optional stop.' },
      { q: 'Where is the tomb entrance?', a: 'Go to Masjid Jamek Kampung Raja in Pagoh. The tomb is within the mosque grounds.' },
      { q: 'Do I need to book ahead?', a: 'Contact the operators in advance for Keraton performances and Nasuha farm activities.' },
    ],
  },
  zh: {
    meta: { title: '麻坡一日自驾｜巴力爪哇海岸、双溪巴浪、巴莪', description: '从勒卡海岸经巴力卡欣红树林和双溪巴浪稻田，到巴莪甘榜拉惹参观陵墓。附各站入口、建议停留时间和半日走法。' },
    card: { title: '巴力爪哇—双溪巴浪—巴莪', text: '从海岸和红树林出发，串起双溪巴浪稻田与巴莪古迹的一日自驾。' },
    kicker: '麻坡自驾路线',
    h1: '从巴力爪哇海岸，走到双溪巴浪与巴莪',
    lead: '早上从黄金丹绒出发，先逛巴力卡欣红树林，再去勒卡海岸和双溪巴浪稻田，最后开到巴莪甘榜拉惹。加上车程与午餐，建议留出一整天。',
    facts: [{ label: '起点', value: '黄金丹绒 → 巴力卡欣红树林' }, { label: '交通', value: '自驾或预约用车' }, { label: '终点', value: '巴莪甘榜拉惹' }],
    blocks: [
      { heading: '上午走海岸，下午进巴莪', paragraphs: ['先把每一站存进地图。上午走红树林和海岸，午餐前去稻田，吃完饭再开往内陆的巴莪，到清真寺院内参观陵墓。下方时长只估算各站停留，开车时间以当天导航为准。'] },
      { heading: '时间不够怎么取舍', paragraphs: ['只有半天，就从麻坡往返勒卡海岸和红树林。以巴莪为重点的话，离开勒卡海岸后可跳过稻田，直接开去甘榜拉惹。天色还亮且有余裕，再加斯里美南迪海岸。'] },
      { heading: '下雨或预约活动时怎么走', paragraphs: ['雨后跳过湿滑或关闭的栈道，去陵墓前先问清真寺院内通行情况。想看爪哇表演或参加纳苏哈农场活动，先向各处运营方预约，再调整当天顺序。'] },
    ],
    faqs: [
      { q: '第一站从哪里进？', a: '第一站是巴力爪哇的巴力卡欣红树林，用 XJ6C+RP 导航。走完栈道后，再去 Jalan Jabbar 上的勒卡海岸。' },
      { q: '全程可以步行吗？', a: '各地区之间搭车，到每一站再步行。' },
      { q: '出发晚了先跳过哪一站？', a: '想保留陵墓古迹的话，先跳过稻田。斯里美南迪海岸是加游点。' },
      { q: '从哪里进陵墓？', a: '先找巴莪的甘榜拉惹清真寺，陵墓在清真寺院内。' },
      { q: '哪些体验要提前约？', a: '爪哇文化馆表演和纳苏哈农场活动建议先联系各自的运营方。' },
    ],
  },
};
