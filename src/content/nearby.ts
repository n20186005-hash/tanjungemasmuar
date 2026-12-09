import type { Locale } from '../i18n/locales';
import type { TopicContent } from './topics';

type Languages = Record<Locale, string>;
const words = (ms: string, en: string, zh: string): Languages => ({ ms, en, zh });
const council = 'https://mpmuar.gov.my/pelawat/destinasi-menarik';
const tourism = 'https://tourism.johor.gov.my/wp-content/uploads/2025/10/MUAR.pdf#page=2';
const tombPhoto = 'https://www.penang-traveltips.com/malaysia/johor/pagoh/makam-sultan-alauddin-riayat-shah.htm';
const johor = 'https://visitjohor2026.my/region/muar/';
const commons = (file: string) =>
  'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(file.replaceAll(' ', '_'));

interface Destination {
  name: Languages;
  address: string;
  source: string;
  visit: Languages;
  arrival: Languages;
  photo?: string;
  photoCaption?: Languages;
  exteriorPhoto?: { image: string; source: string; caption: Languages };
  operator?: string;
  map?: string;
  hoursSource?: string;
  hours?: Languages;
  fees?: Languages;
}

const destinations = {
  'tanjung-ketapang': {
    name: words('Taman Tanjung Ketapang', 'Tanjung Ketapang Park', '丹绒吉打邦公园'),
    address: 'Jalan Sultanah, Taman Sri Tanjung, 84000 Muar, Johor',
    photo: 'Libur',
    source: council,
    visit: words('Taman pesisir ini sesuai untuk melihat pertemuan muara dan hutan bakau. Pilih laluan awam dan ambil gambar dari bahagian laluan yang kering.', 'Visit this coastal park for views where the estuary meets the mangroves. Stay on public paths and frame the shoreline from a dry section.', '到这座海岸公园看河口与红树林相接的景色。沿公共步道走，在干燥路段取景。'),
    arrival: words('Cari pin Taman Tanjung Ketapang di Jalan Sultanah sebelum meninggalkan Tanjung Emas.', 'Use the park pin on Jalan Sultanah before leaving Tanjung Emas.', '从黄金丹绒出发前，先定位 Jalan Sultanah 上的丹绒吉打邦公园。'),
  },
  'laman-bakau-parit-kassim': {
    name: words('Laman Bakau Parit Kassim', 'Parit Kassim Mangrove Park', '巴力卡欣红树林园'),
    address: 'XJ6C+RP, 84150 Parit Jawa, Johor',
    source: 'https://visitjohor2026.my/listing/laman-bakau-parit-kassim/',
    map: 'https://www.google.com/maps/dir/?api=1&destination=1.962043%2C102.6218247',
    operator: 'Komuniti Bakau Parit Jawa',
    hours: words('Hubungi +60 17-746 3880 untuk waktu akses laluan pada hari lawatan.', 'Call +60 17-746 3880 for boardwalk access times on the day of your visit.', '出发前可拨 +60 17-746 3880，询问当天的栈道通行时间。'),
    visit: words('Jejaki perubahan pemandangan daripada darat ke bakau. Gunakan laluan yang dibuka dan perhatikan keadaan papan laluan selepas hujan.', 'Watch the landscape change from dry land to mangroves. Follow open paths and check the boardwalk surface after rain.', '从陆地走向红树林，看潮间带的景观变化。走开放路段，雨后留意木栈道表面。'),
    arrival: words('Gunakan kod lokasi XJ6C+RP di Parit Jawa. Gabungkan dengan Pantai Leka jika meneruskan perjalanan di pesisir.', 'Use the XJ6C+RP pin in Parit Jawa. Pair it with Pantai Leka if continuing along the coast.', '导航至巴力爪哇的 XJ6C+RP。继续走海岸线时，可顺道前往勒卡海岸。'),
    photo: 'Tourism Johor',
  },
  'pantai-leka': {
    name: words('Pantai Leka', 'Pantai Leka', '勒卡海岸'),
    address: 'Jalan Jabbar, 84150 Parit Jawa, Johor',
    source: 'https://tourism.johor.gov.my/wp-content/uploads/2023/10/Travelguide-johorv3_finalprint_compressed-2.pdf#page=32',
    map: 'https://www.google.com/maps/search/?api=1&query=1.95124%2C102.63496',
    visit: words('Datang untuk melihat landskap pesisir dan bot nelayan. Bawa teropong jika mahu melihat burung dari darat.', 'Come for coastal views and fishing boats. Bring binoculars if you want to look for birds from shore.', '这里适合看海岸景色和渔船。想在岸上观鸟，可以带上望远镜。'),
    arrival: words('Ikut Jalan Jabbar ke kawasan pesisir Pantai Leka di Parit Jawa. Gunakan pin pantai untuk menentukan tempat turun.', 'Follow Jalan Jabbar to the Pantai Leka waterfront in Parit Jawa. Use the beach pin for your drop-off.', '沿巴力爪哇的 Jalan Jabbar 开到海边，以勒卡海岸的坐标作为下车点。'),
    photo: 'Tourism Johor',
  },
  'bukit-kepong-emergency-gallery': {
    name: words('Galeri Darurat Bukit Kepong', 'Bukit Kepong Emergency Gallery', '武吉哈逢紧急状态纪念馆'),
    address: 'KM 52, Jalan Muar, Bukit Kepong, 84600 Muar, Johor',
    source: 'https://www.rmp.gov.my/content/galeri-darurat-bukit-kepong?lang=en',
    operator: 'Polis Diraja Malaysia (PDRM)',
    hours: words('Selasa–Khamis dan Sabtu–Ahad 10:00–18:00. Jumaat 10:00–12:30 dan 14:30–18:00. Isnin tutup.', 'Tuesday–Thursday and Saturday–Sunday 10:00–18:00. Friday 10:00–12:30 and 14:30–18:00. Closed Monday.', '周二至周四、周六及周日 10:00–18:00。周五 10:00–12:30、14:30–18:00。周一闭馆。'),
    fees: words('Masuk percuma.', 'Free admission.', '免费入馆。'),
    visit: words('Mulakan dengan pameran tentang Darurat 1948–1960, kemudian lihat bagaimana galeri menghubungkan sejarah setempat dengan peristiwa di seluruh negara.', 'Start with the exhibits on the 1948–1960 Emergency, then see how the gallery connects local history with events elsewhere in Malaysia.', '先看 1948 至 1960 年紧急状态展览，再了解展馆如何把武吉哈逢的地方历史串联到马来西亚各地的事件。'),
    arrival: words('Pandu ke KM 52 di Jalan Muar dan gunakan pin galeri di Bukit Kepong. Jika datang pada Jumaat, pilih salah satu sesi.', 'Drive to KM 52 on Jalan Muar and use the gallery pin in Bukit Kepong. On Fridays, plan around the two sessions.', '自驾沿 Jalan Muar 到第 52 公里处，以武吉哈逢纪念馆为目的地。周五有上午及下午两段开放时间。'),
    photo: 'Tourism Johor',
  },
  'makam-sultan-alauddin-pagoh': {
    name: words('Makam Sultan Alauddin Riayat Syah', 'Sultan Alauddin Riayat Syah’s Tomb', '苏丹阿拉乌丁墓'),
    address: 'Masjid Jamek Kampung Raja, Pagoh, Muar, Johor',
    hours: words('Tanya pihak masjid tentang akses ke pekarangan dan elakkan waktu solat berjemaah.', 'Ask the mosque about access to its grounds and plan around congregational prayers.', '到访前向清真寺询问院内何时可进入，避开集体礼拜时段。'),
    photo: 'Penang Travel Tips',
    source: 'https://malaycivilization.com.my/items/show/135423',
    visit: words('Berhenti untuk memahami kaitan Pagoh dengan warisan Kesultanan Melaka. Jaga adat di kawasan makam.', 'Stop here to explore Pagoh’s connection with the Malacca Sultanate. Observe the etiquette of a burial site.', '这里是了解巴莪与马六甲苏丹王朝渊源的一站。进入陵墓区域时请遵守现场礼仪。'),
    arrival: words('Masuk melalui pekarangan Masjid Jamek Kampung Raja dan ikut laluan yang dibenarkan ke makam.', 'Approach through the grounds of Masjid Jamek Kampung Raja and follow permitted access to the tomb.', '先到甘榜拉惹清真寺，再从院内沿允许通行的路线前往陵墓。'),
  },
  'nasuha-herbal-farm': {
    name: words('Ladang Herba Nasuha', 'Nasuha Herbal Farm', '纳苏哈香草农场'),
    address: 'Jalan Muar–Pagoh, Muar, Johor',
    source: 'https://pertanian.johor.gov.my/web/2025/04/lawatan-kerja-ke-syarikat-nasuha-herba-rempah-karya-sari-sdn-bhd/',
    operator: 'Nasuha Herba & Rempah Karya Sari Sdn Bhd',
    hours: words('Waze menyenaraikan 10:30–17:00 pada Rabu–Isnin. Hubungi +60 18-768 1000 untuk waktu dan tempahan aktiviti ladang.', 'Waze lists 10:30–17:00 Wednesday–Monday. Call +60 18-768 1000 to confirm hours and book farm activities.', 'Waze 列示周三至周一 10:30–17:00。参观农场或参加体验前，请致电 +60 18-768 1000 确认时间及预约。'),
    hoursSource: 'https://www.waze.com/live-map/directions/my/johor-darul-tazim/muar/nasuha-herbs-and-spice-farm-%28restoran%2C-kilang-and-ladang-rempah-ratus-dan-herba%29?to=place.ChIJ-crMqiG50TERfflGeiMa_DU',
    visit: words('Jadikan ladang ini hentian bertema tumbuhan herba dan rempah. Hubungi ladang sebelum perjalanan jika anda mahu mengikuti lawatan atau aktiviti tertentu.', 'Make this a stop for herbs and spices. Contact the farm before travelling if you have a particular tour or activity in mind.', '把这里安排为香草与香料主题的一站。若想参加特定导览或活动，出发前先联系农场。'),
    arrival: words('Gunakan nama ladang ketika memandu di Jalan Muar–Pagoh dan cari laluan masuk yang dibuka kepada tetamu.', 'Use the farm name when driving along Jalan Muar–Pagoh and look for the visitor entrance.', '沿 Jalan Muar–Pagoh 驾车时使用农场全名导航，按现场标识寻找访客入口。'),
    photo: 'Tourism Johor',
  },
  'muar-art-gallery': {
    name: words('Muar Art Gallery', 'Muar Art Gallery', '麻坡艺术馆'),
    address: 'Muar, Johor',
    source: council,
    visit: words('Gabungkan galeri dengan seni jalanan di pusat Muar. Semak pameran semasa sebelum merancang lawatan dalaman.', 'Pair the gallery with street art in central Muar. Check current exhibitions before planning an indoor visit.', '可将艺术馆与麻坡市中心的街头艺术串成一条路线。安排室内参观前，先查询当前展览。'),
    arrival: words('Gunakan pin Muar Art Gallery untuk tempat turun; simpan pin Lorong Mural sebagai hentian seterusnya.', 'Use the Muar Art Gallery pin for your drop-off and save Mural Lane as your next stop.', '使用麻坡艺术馆的地图标记下车，再把壁画巷存为下一站。'),
    photo: 'Tourism Johor',
  },
  'nan-hai-fei-lai': {
    name: words('Tokong Nan Hai Fei Lai', 'Nan Hai Fei Lai Temple', '麻坡南海飞来观音庙'),
    address: 'Bandar Maharani, Muar, Johor',
    source: 'https://commons.wikimedia.org/wiki/Category:Nan_Hai_Fei_Lai_Temple',
    photo: 'Nan Hai Fei Lai Temple.jpg',
    visit: words('Lihat bumbung dan perincian pintu masuk tokong bersejarah ini. Beri laluan kepada penganut, terutama di depan altar.', 'Look at the roof and entrance details of this historic temple. Give worshippers space, especially in front of the altar.', '参观时留意这座老庙的屋顶与入口细部，尤其要给神坛前祭拜的人留出空间。'),
    arrival: words('Cari nama penuh tokong di Bandar Maharani. Letak kenderaan di petak awam sebelum berjalan ke pintu masuk.', 'Search for the full temple name in Bandar Maharani. Use a public parking space and walk to the entrance.', '搜索位于 Bandar Maharani 的庙宇全名。把车停在公共车位，再步行到庙门。'),
  },
  'sultan-abu-bakar-building': {
    name: words('Bangunan Sultan Abu Bakar', 'Sultan Abu Bakar Building', '麻坡苏丹阿布峇卡大楼'),
    address: 'Bandar Maharani, Muar, Johor',
    source: 'https://commons.wikimedia.org/wiki/Category:Muar_District_Office',
    photo: 'Sultan Abu Bakar Building.jpg',
    visit: words('Perhatikan susunan tingkap dan muka bangunan pejabat daerah dari laluan awam. Rancang hentian ini sebagai persinggahan seni bina luar.', 'Look at the district office’s window rhythm and façade from a public path. Plan this as an exterior architecture stop.', '从公共步道看县署的窗户排列与立面，把这里安排为建筑外观短访。'),
    arrival: words('Cari Bangunan Sultan Abu Bakar dengan tambahan “Muar” pada peta. Kekal di sebelah jalan yang mempunyai laluan pejalan kaki.', 'Search for Bangunan Sultan Abu Bakar with “Muar” on the map. Use the side of the road with a pedestrian path.', '在地图上输入建筑名并加上“Muar”。沿有人行道的一侧行走。'),
  },
  'muar-high-school': {
    name: words('Sekolah Tinggi Muar', 'Muar High School', '麻坡高级中学'),
    address: 'Jalan Meriam, Taman Sri Tanjung, 84000 Muar, Johor',
    source: 'https://www.mpmuar.gov.my/storage/app/media/Pelawat/senarai_sekolah_ppd_muar.pdf#page=39',
    photo: 'Muar High School.jpg',
    visit: words('Lihat bangunan sekolah dari luar sebagai sebahagian daripada perjalanan seni bina Muar. Elakkan waktu turun dan ambil murid.', 'View the school building from outside on an architecture walk. Avoid student drop-off and pick-up times.', '把学校外观纳入麻坡建筑散步路线。避开学生上下学的接送时段。'),
    arrival: words('Tuju ke Sekolah Tinggi Muar (SMK Tinggi Muar) di Jalan Meriam. Berhenti di kawasan awam dan beri ruang kepada pintu pagar sekolah.', 'Go to Sekolah Tinggi Muar (SMK Tinggi Muar) on Jalan Meriam. Stay in public areas and leave the school gate clear.', '前往 Jalan Meriam 上的麻坡高级中学（Sekolah Tinggi Muar，亦称 SMK Tinggi Muar）。请停留在公共区域，给校门留出通行空间。'),
  },
  'sultan-ismail-bridge': {
    name: words('Jambatan Sultan Ismail', 'Sultan Ismail Bridge', '苏丹依斯迈大桥'),
    address: 'Sungai Muar, Muar, Johor',
    source: commons('Sultan Ismail Bridge.jpg'),
    photo: 'Sultan Ismail Bridge.jpg',
    visit: words('Lihat bentang jambatan dari tebing awam untuk memahami kedudukan pusat bandar di Sungai Muar. Ambil gambar dari tebing atau laluan awam.', 'View the span from the public riverbank to see how central Muar sits against the river. Photograph it from the bank or a public path.', '从公共河岸看桥身，也能看清麻坡市中心与河流的位置关系。拍照请选岸边或公共步道。'),
    arrival: words('Pilih Jambatan Sultan Ismail di Muar pada peta. Jika datang dengan kereta, cari tempat berhenti yang dibenarkan di tebing dahulu.', 'Select Sultan Ismail Bridge in Muar. If driving, first choose a legal stopping place by the river.', '在地图上选麻坡的苏丹依斯迈大桥。自驾先找河岸允许停车的位置。'),
  },
  'maharani-public-market': {
    name: words('Pasar Awam Maharani', 'Maharani Public Market', '麻坡马哈拉尼公共市场'),
    address: 'Bandar Maharani, Muar, Johor',
    source: commons('Maharani Public Market.jpg'),
    photo: 'Maharani Public Market.jpg',
    visit: words('Sediakan masa untuk melihat pilihan hasil tempatan dan bandingkan harga gerai. Datang awal jika keutamaan anda ialah membeli barang dapur.', 'Take time to browse local produce and compare stalls. Go early if your priority is shopping for fresh ingredients.', '留些时间看看本地农产，并比较摊位价格。以购买新鲜食材为主的话，建议早些到。'),
    arrival: words('Gunakan pin Pasar Awam Maharani. Jika menurunkan penumpang, elakkan ruang memunggah barang.', 'Use the Maharani Public Market pin. Keep loading spaces clear when dropping off passengers.', '使用公共市场的地图标记。下客时避开摊贩的装卸区。'),
  },
  'maharani-square': {
    name: words('Dataran Maharani', 'Maharani Square', '马哈拉尼广场'),
    address: 'Bandar Maharani, Muar, Johor',
    source: commons('Maharani Square.jpg'),
    photo: 'Maharani Square.jpg',
    visit: words('Gunakan dataran sebagai hentian singkat antara pasar dan tebing sungai. Ketika acara berlangsung, pilih laluan pejalan kaki yang masih dibuka.', 'Use the square as a short stop between the market and the river. During events, follow pedestrian routes that remain open.', '可以把广场作为市场与河岸之间的短暂停留点。遇到活动时，请走仍开放的行人路线。'),
    arrival: words('Pilih “Dataran Maharani” di pusat Muar. Jika sudah berada di pusat bandar, teruskan dengan berjalan kaki.', 'Select “Dataran Maharani” in central Muar. If you are already in town, continue on foot.', '定位麻坡市中心的“Dataran Maharani”。如果已经在市区，可步行前往。'),
  },
  'bentayan-hawker-centre': {
    name: words('Medan Selera Bentayan', 'Bentayan Hawker Centre', '文打烟熟食中心'),
    address: 'Bentayan, Muar, Johor',
    source: commons('Bentayan Food Court.jpg'),
    photo: 'Bentayan Food Court.jpg',
    visit: words('Pilih gerai selepas melihat makanan yang tersedia pada hari itu. Datang bersama kumpulan kecil jika mahu berkongsi beberapa hidangan.', 'Choose a stall after seeing what is available that day. Visit with a small group if you want to share several dishes.', '到场先看看当天有哪些摊位营业。几个人同行，可以分点不同餐食交换尝试。'),
    arrival: words('Cari Medan Selera Bentayan dan semak nama papan tanda sebelum turun di kawasan terminal.', 'Search for the hawker centre and check the sign before getting out near the terminal.', '导航到文打烟熟食中心，在客运站附近下车前认准熟食中心招牌。'),
  },
  'sabak-awor': {
    name: words('Medan Ikan Bakar Sabak Awor', 'Sabak Awor Grilled Fish Centre', '沙巴阿哇烤鱼中心'),
    address: 'Jalan Cahaya, Sabak Awor, 84000 Muar, Johor',
    source: johor,
    visit: words('Tanya gerai tentang ikan yang tersedia, cara masak dan harga sebelum membuat pesanan. Jadikan persinggahan ini tempat makan selepas melawat pusat Muar.', 'Ask about available fish, preparation and prices before ordering. Plan this as a meal stop after visiting central Muar.', '点单前先问当天有哪些鱼、怎么烹调以及如何计价。适合在游完麻坡市中心后专程来吃一餐。'),
    arrival: words('Tetapkan Jalan Cahaya, Sabak Awor sebagai destinasi. Pilih pin medan ikan bakar supaya kenderaan berhenti di kompleks yang betul.', 'Set Jalan Cahaya, Sabak Awor as the destination. Use the grilled fish centre pin so the driver reaches the right complex.', '导航至 Sabak Awor 的 Jalan Cahaya，选择烤鱼中心的专属标记，方便司机找到正确的餐饮区。'),
    photo: 'Tourism Johor',
  },
  'pantai-seri-menanti': {
    name: words("Pantai Seri Menanti", "Seri Menanti Beach", "斯里美南迪海岸"),
    address: "Seri Menanti, Muar, Johor",
    source: tourism,
    visit: words("Pilih petang untuk bersantai di tepi pantai dan melihat cahaya di atas air.", "Budget a late-afternoon stop for shoreline views and light on the water.", "安排傍晚到岸边，看看水面上的天光。"),
    arrival: words("Cari pin pantai di daerah Muar dan ikut jalan pesisir menuju Seri Menanti.", "Select the beach in Muar District and follow the coastal road to Seri Menanti.", "选择麻坡县的海岸标记，沿海岸道路前往斯里美南迪。"),
    photo: 'Tourism Johor',
  },
  'sawah-sungai-balang': {
    name: words("Sawah Sungai Balang", "Sungai Balang Rice Fields", "双溪巴浪稻田"),
    address: "Sungai Balang, Muar, Johor",
    source: tourism,
    visit: words("Lihat hamparan sawah dari laluan awam. Warna petak berubah mengikut musim tanaman.", "See the fields from a public lane. The colours of the plots change with the growing cycle.", "从公共小路看成片稻田，田块颜色会随种植周期变化。"),
    arrival: words("Pilih pin sawah Sungai Balang dan berhenti di tempat yang tidak mengganggu laluan kenderaan tani.", "Use the rice-field pin and pick a stopping point clear of farm traffic.", "用双溪巴浪稻田标记导航，在不挡农用车辆的位置停留。"),
    photo: 'Tourism Johor',
  },
  'kraton-embah-anang': {
    name: words("Kraton Embah Anang", "Kraton Embah Anang", "恩巴阿南爪哇文化馆"),
    address: "Sungai Balang, Muar, Johor",
    source: tourism,
    visit: words("Lihat seni bina Jawa. Tanya pengendali jika mahu melihat persembahan gamelan atau kuda kepang.", "Look at the Javanese architecture. Ask the venue about gamelan or kuda kepang performances.", "留意爪哇式建筑。想看甘美兰或竹马舞表演，可先向场地方查询。"),
    arrival: words("Gunakan nama Keraton Mbah Anang bersama Kampung Sarang Buaya pada peta.", "Search for Keraton Mbah Anang with Kampung Sarang Buaya in the map app.", "用“Keraton Mbah Anang”和“Kampung Sarang Buaya”一起搜索地图。"),
    photo: 'Tourism Johor',
  },
  'sungai-gersik-hot-spring': {
    name: words("Kolam Air Panas Sungai Gersik", "Sungai Gersik Hot Spring", "双溪格锡温泉"),
    address: "Sungai Gersik, Muar, Johor",
    source: tourism,
    visit: words("Lihat penanda suhu sebelum memilih kolam. Berehat di kawasan teduh antara sesi rendaman.", "Check the pool temperature signs before choosing where to soak. Take a shaded break between sessions.", "入池前先看水温标示，泡过一轮后可到阴凉处休息。"),
    arrival: words("Tetapkan nama kolam di Sungai Gersik dan ikut papan masuk di kawasan rekreasi.", "Set the Sungai Gersik hot spring as your destination and follow the recreation area entrance signs.", "定位双溪格锡温泉，按休闲区的入口指示前往。"),
    photo: 'Tourism Johor',
  },
  'dimpian-agro-farm': {
    name: words("D’Impian Agro Farm", "D’Impian Agro Farm", "D’Impian 农业体验园"),
    address: "234 Jalan Muar, Kampung Sungai Belukang, 83610, Johor",
    source: tourism,
    visit: words("Pilih aktiviti keluarga seperti melihat kawasan tanaman dan haiwan; tanya pengendali tentang sesi yang berlangsung.", "Pick family activities such as seeing the growing areas and animals. Ask the operator what is running that day.", "可带孩子看种植区和动物，到场前先问当天有哪些活动。"),
    arrival: words("Gunakan alamat Jalan Muar di Kampung Sungai Belukang dan cari pintu masuk ladang.", "Use the Jalan Muar address in Kampung Sungai Belukang and look for the farm entrance.", "按 Kampung Sungai Belukang 的 Jalan Muar 门牌导航，留意农场入口。"),
    photo: 'Tourism Johor',
  },
  'tmiyc-muar': {
    name: words("TMIYC Muar", "TMIYC Muar", "麻坡 TMIYC 青年中心"),
    address: "Muar, Johor",
    source: tourism,
    visit: words("Semak kalendar bengkel dan pameran sebelum singgah di pusat kreatif belia ini.", "Check the workshop and exhibition calendar before stopping at this youth creative centre.", "到访青年创意中心前，可先看工作坊和展览日程。"),
    arrival: words("Gunakan nama TMIYC Muar sebagai titik turun dan ikut pintu masuk yang dinyatakan untuk acara anda.", "Set TMIYC Muar as the drop-off, then follow the entrance instructions for your event.", "用“TMIYC Muar”作为下车点，再按所参加活动的指示找入口。"),
    photo: 'Tourism Johor',
  },
  'songkok-masood-hussin': {
    name: words("Butik Songkok Masood Hussin", "Masood Hussin Songkok Boutique", "马苏德侯赛因传统帽店"),
    address: "Muar, Johor",
    source: tourism,
    visit: words("Lihat songkok baldu dan tanya tentang saiz atau tempahan. Minta izin sebelum mengambil gambar di ruang kerja.", "Look at the velvet songkok and ask about sizing or orders. Ask before photographing the workspace.", "看看丝绒制的马来传统帽，也可询问尺寸和订做。拍摄制作区前先征得同意。"),
    arrival: words("Cari nama butik pada peta Muar dan padankan dengan papan tanda kedai.", "Search for the boutique by name in Muar and match the destination to the shop sign.", "用店名在麻坡搜索，抵达后核对门面招牌。"),
    photo: 'Tourism Johor',
  },
  'kopi-434': {
    name: words("Kopi 434", "Kopi 434", "434 咖啡馆"),
    address: "Muar, Johor",
    source: tourism,
    visit: words("Cuba kopi bancuhan kedai dan lihat pilihan biji yang boleh dibawa pulang.", "Try a house coffee and browse the beans available to take home.", "可先点一杯店里冲煮的咖啡，再看看有哪些咖啡豆可带走。"),
    arrival: words("Tetapkan Kopi 434 di Muar dan cari papan tanda kedai sebelum turun.", "Select Kopi 434 in Muar and look for the shop sign at your drop-off.", "选择麻坡的 Kopi 434，下车时留意咖啡馆招牌。"),
    photo: 'Tourism Johor',
  },
  'muar-soup-house': {
    name: words("Muar Soup House", "Muar Soup House", "麻坡汤馆"),
    address: "Muar, Johor",
    source: tourism,
    visit: words("Lihat pilihan sup dan saiz hidangan sebelum memesan; satu hidangan sampingan boleh dikongsi jika datang berkumpulan.", "Check the soup options and portion sizes before ordering; groups can share a side.", "点菜前先看汤品和份量，同行者可以加点一份小菜分享。"),
    arrival: words("Gunakan nama penuh restoran untuk perjalanan dari pusat bandar.", "Use the full restaurant name to navigate from central Muar.", "从市中心前往时，以餐馆全名导航。"),
    photo: 'Tourism Johor',
  },
  'tommistan-cafe': {
    name: words("Tommistan Cafe", "Tommistan Cafe", "Tommistan 海边咖啡馆"),
    address: "Parit Pechah, Muar, Johor",
    source: tourism,
    visit: words("Jadikan kafe ini tempat berehat di pesisir Parit Pechah. Pilih waktu terang jika mahu melihat laut.", "Use the café for a break on the Parit Pechah coast. Go in daylight if the sea view is your priority.", "可把咖啡馆作为巴力贝查海岸线的休息站。想看海的话，建议白天到访。"),
    arrival: words("Tetapkan nama kafe bersama Parit Pechah sebelum keluar dari pusat Muar.", "Search for the café with Parit Pechah before leaving town.", "离开麻坡市中心前，用咖啡馆名称加“Parit Pechah”定位。"),
    photo: 'Tourism Johor',
  },
  'kedai-kopi-al-saeed': {
    name: words("Kedai Kopi Al Saeed", "Kedai Kopi Al Saeed", "Al Saeed 咖啡店"),
    address: "Muar, Johor",
    source: tourism,
    visit: words("Datang untuk sarapan gaya kedai kopi. Lihat lauk yang masih ada sebelum memilih nasi lemak atau hidangan lain.", "Go for a coffee-shop breakfast. Check what is on the counter before choosing nasi lemak or another dish.", "适合来吃老式咖啡店早餐。点椰浆饭或其他餐点前，可先看看当天还有什么配菜。"),
    arrival: words("Cari nama kedai di Muar dan gunakan papan kedai untuk menentukan pintu masuk.", "Search for the shop in Muar and use its sign to identify the entrance.", "在麻坡搜索店名，抵达后按招牌找入口。"),
    photo: 'Tourism Johor',
  },
  'libta-coffee': {
    name: words("Libta Coffee", "Libta Coffee", "Libta 咖啡馆"),
    address: "11 Jalan Naib Piee 1, 84300 Muar, Johor",
    source: johor,
    visit: words("Singgah untuk minuman dan rehat apabila melalui kawasan Naib Piee.", "Stop for a drink and a break when passing through Naib Piee.", "经过 Naib Piee 一带时，可在这里喝杯咖啡、歇一会儿。"),
    arrival: words("Tetapkan nombor 11 di Jalan Naib Piee 1 untuk membezakan kafe daripada perniagaan lain berdekatan.", "Set number 11 on Jalan Naib Piee 1 to identify the café among nearby businesses.", "定位 Jalan Naib Piee 1 的 11 号，以便和附近其他店铺区分。"),
    photo: 'Tourism Johor',
  },
  'kampung-sarang-buaya': {
    name: words("Homestay Kampung Sarang Buaya", "Sarang Buaya Village Homestay", "沙让布亚村民宿接待中心"),
    address: 'Sarang Buaya Homestay Centre, Pos 55, 83600 Semerah, Johor',
    photo: 'Koperasi Homestay Sarang Buaya',
    exteriorPhoto: {
      image: '/images/nearby/kampung-sarang-buaya-exterior.webp',
      source: 'https://www.google.com/maps/place/Homestay+Sg+Sarang+Buaya/@1.8928559,102.7745942,3a,123.1y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgIC78rWPggE!2e10!3e12!7i732!8i342!4m10!3m9!1s0x31d1ad503a2663c1:0x7c48b9bd155f55e9!5m2!4m1!1i2!8m2!3d1.8930447!4d102.7743775!10e5!16s%2Fg%2F11w7mdjybk',
      caption: words('Bahagian luar bangunan Homestay Sarang Buaya di Pos 55, daripada foto pengendali pada Ogos 2024.', 'Exterior of the Homestay Sarang Buaya building at Pos 55, photographed by the operator in August 2024.', '沙让布亚 Pos 55 民宿接待点的建筑外观，由运营方于 2024 年 8 月拍摄。'),
    },
    photoCaption: words('Foto kumpulan daripada koperasi homestay Sarang Buaya', 'Group photograph from the Sarang Buaya Homestay cooperative', '沙让布亚民宿合作社发布的活动合照'),
    source: 'https://www.malaysia.travel/explore/kampung-sarang-buaya',
    visit: words("Tanya hos kampung tentang program gamelan atau membuat dodol yang tersedia untuk pelawat.", "Ask the village hosts about gamelan or dodol-making sessions available to visitors.", "向村里的接待方查询可参加的甘美兰或椰糖糕制作活动。"),
    arrival: words("Hubungi hos untuk titik pertemuan sebelum masuk ke kawasan kampung.", "Contact your host for the meeting point before entering the village.", "进村前先向接待方确认集合地点。"),
  },
  'terminal-feri-muar': {
    name: words("Terminal Feri Muar", "Muar Ferry Terminal", "麻坡渡轮码头"),
    address: 'Jalan Maharani, Pekan Muar, 84000 Muar, Johor',
    photo: 'Bandar Maharani Ferry Terminal.JPG',
    photoCaption: words('Bangunan terminal feri Bandar Maharani pada 2016', 'Bandar Maharani Ferry Terminal building in 2016', '2016 年拍摄的马哈拉尼渡轮客运大楼'),
    source: 'https://www.marine.gov.my/jlm/admin/assets/uploads/images/contents/20231030112727-bca3c-senarai-jeti-penumpang-jlm-wilayah-utara.pdf#page=14',
    visit: words("Singgah jika perjalanan anda melibatkan feri. Semak pengendali dan dokumen perjalanan sebelum ke terminal.", "Use this stop if your trip involves a ferry. Check with the operator and review travel documents before going.", "搭渡轮时可使用这个客运码头。去码头前，向运营方核对班次和所需证件。"),
    arrival: words("Cari Terminal Feri Muar di pusat bandar dan minta kenderaan berhenti di pintu terminal.", "Search for Muar Ferry Terminal in the town centre and ask for drop-off at the terminal entrance.", "定位市区的麻坡渡轮码头，在客运站入口下车。"),
  },
  'trinity-presbyterian-church': {
    name: words('Gereja Presbyterian Trinity', 'Trinity Presbyterian Church', '麻坡三一长老会教堂'),
    address: 'Muar, Johor',
    source: commons('Trinity Presbyterian Church Muar.jpg'),
    photo: 'Trinity Presbyterian Church Muar.jpg',
    visit: words('Lihat bangunan gereja dari laluan awam. Jika ibadat berlangsung, gunakan ruang pejalan kaki tanpa mengganggu jemaat.', 'View the church from a public path. During services, leave access clear for the congregation.', '沿公共步道欣赏教堂建筑。礼拜期间请给会众留出通行空间。'),
    arrival: words('Cari nama gereja bersama “Muar” dan pilih tempat turun di laluan awam berdekatan.', 'Search for the church with “Muar” and choose a drop-off on a nearby public road.', '搜索教堂名并加上“Muar”，在附近公共道路允许下车的地方停靠。'),
  },
  'muar-teochew-association': {
    name: words('Persatuan Teochew Muar', 'Muar Teochew Association', '麻坡潮州会馆'),
    address: 'Bandar Maharani, Muar, Johor',
    source: commons('Muar TeochewSociety view.jpg'),
    photo: 'Muar TeochewSociety view.jpg',
    visit: words('Perhatikan tulisan pada muka bangunan persatuan dan kaitkan persinggahan luar ini dengan sejarah persatuan masyarakat di bandar lama.', 'Read the lettering on the association’s façade and use this exterior stop to explore the old town’s community associations.', '从街上看看会馆外墙的题字，可把这里作为了解老城区社团历史的一站。'),
    arrival: words('Cari Muar Teochew Association pada peta dan gunakan papan nama bangunan untuk mengenal pasti lokasi.', 'Search for Muar Teochew Association and use the building sign to identify the location.', '在地图上搜索 Muar Teochew Association，再以建筑上的会馆招牌确认位置。'),
  },
  'fung-seng-bakery': {
    name: words('Kedai Roti Fung Seng', 'Fung Seng Bakery', '麻坡 Fung Seng 面包店'),
    address: 'Bandar Maharani, Muar, Johor',
    source: commons('Fung Seng Bakery.jpg'),
    photo: 'Fung Seng Bakery.jpg',
    visit: words('Singgah untuk melihat pilihan roti yang dijual dan tanya tentang keluaran hari itu. Sesuai sebagai hentian beli-belah ringkas semasa berjalan di bandar.', 'Browse the bread counter and ask what was baked that day. It makes a short shopping stop on a town walk.', '经过老城时可顺道看柜台里的面包，问店员当天有哪些刚出炉的品项。'),
    arrival: words('Cari “Fung Seng Bakery Muar” dan padankan dengan papan kedai ketika sampai.', 'Search for “Fung Seng Bakery Muar” and match the location to the storefront sign.', '搜索“Fung Seng Bakery Muar”，抵达后与门面招牌核对。'),
  },
} satisfies Record<string, Destination>;

export type NearbyId = keyof typeof destinations;
export const nearby: Record<NearbyId, Destination> = destinations;
export const nearbyIds = Object.keys(nearby) as NearbyId[];
const photoSources: Record<string, string> = {
  'Tourism Johor': tourism,
  'Penang Travel Tips': tombPhoto,
  'Libur': 'https://www.libur.com.my/singgah-taman-tanjung-ketapang-tempat-healing-orang-muar/',
  'Koperasi Homestay Sarang Buaya': 'https://kosara.digikop.coop.my/?page_id=1941',
};
export const nearbyPhotoSource = (photo: string) => photoSources[photo] ?? commons(photo);
export const nearbyPhotoCredit = (photo: string) => Object.hasOwn(photoSources, photo) ? photo : 'Wikimedia Commons';
export const mapSearch = (query: string) =>
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);

const labels = {
  kicker: words('Tarikan sekitar Muar', 'Places around Muar', '麻坡周边景点'),
  location: words('Lokasi', 'Location', '地点'),
  arrival: words('Cara ke sini', 'Getting there', '交通与入口'),
  visit: words('Cadangan lawatan', 'Planning your visit', '游览建议'),
  hours: words('Waktu lawatan', 'Opening hours', '开放时间'),
  fees: words('Bayaran', 'Admission', '门票与费用'),
  whereQuestion: words('Di manakah tempat ini?', 'Where is it?', '这个地点在哪里？'),
  visitQuestion: words('Apa yang boleh dibuat di sini?', 'What can I do here?', '这里可以怎么玩？'),
  arrivalQuestion: words('Bagaimana hendak sampai?', 'How do I get there?', '怎么到这里？'),
};

export function nearbyContent(destination: Destination, locale: Locale): TopicContent {
  const title = destination.name[locale];
  const description = destination.visit[locale];
  const access = destination.arrival[locale];
  const facts = [{ label: labels.location[locale], value: destination.address }];
  const faqs = [
    { q: labels.whereQuestion[locale], a: destination.address },
    { q: labels.visitQuestion[locale], a: description },
    { q: labels.arrivalQuestion[locale], a: access },
  ];

  for (const [label, value] of [[labels.hours, destination.hours], [labels.fees, destination.fees]] as const) {
    if (value) {
      facts.push({ label: label[locale], value: value[locale] });
      faqs.push({ q: label[locale], a: value[locale] });
    }
  }

  return {
    meta: { title: `${title} | ${labels.kicker[locale]}`, description },
    card: { title, text: description },
    kicker: labels.kicker[locale],
    h1: title,
    lead: description,
    facts,
    blocks: [{ heading: labels.arrival[locale], paragraphs: [access] }],
    faqs,
  };
}
