/**
 * WanderNest Database Seeder
 * Seeds 13 Pan India tour packages to MongoDB
 *
 * Run with: node seed.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Tour     = require('./models/Tour');

const tours = [
  // ── NORTH INDIA ──────────────────────────────────────
  {
    tourId: 1, featured: true,
    title: 'Golden Triangle Splendor',
    destination: 'Delhi – Agra – Jaipur', state: 'Rajasthan / UP / Delhi',
    region: 'North India', category: 'Heritage', days: 6, nights: 5,
    price: { budget: 12000, midRange: 22000, luxury: 45000 },
    rating: 4.8, reviews: 1240,
    img: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&q=80',
    highlights: ['Taj Mahal sunrise visit', 'Amber Fort elephant ride', 'Red Fort & Old Delhi', 'Hawa Mahal & City Palace', 'Fatehpur Sikri'],
    includes: ['AC Transport', 'Breakfast daily', '4★ Hotel', 'Expert guide', 'All entry tickets'],
    bestSeason: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
    ai: { trend: 'rising', msg: '⚠️ Peak season approaching! Price rising fast.' },
    itinerary: [
      { day: 1, title: 'Delhi Arrival', desc: 'India Gate, Qutub Minar, Connaught Place dinner' },
      { day: 2, title: 'Old Delhi Tour', desc: 'Red Fort, Jama Masjid, Chandni Chowk food walk' },
      { day: 3, title: 'Agra — Taj at Sunset', desc: 'Drive to Agra, Agra Fort, Taj Mahal at sunset' },
      { day: 4, title: 'Taj Sunrise & Jaipur', desc: 'Dawn at Taj, drive to Jaipur via Fatehpur Sikri' },
      { day: 5, title: 'Pink City Jaipur', desc: 'Amber Fort, City Palace, Hawa Mahal, Jantar Mantar' },
      { day: 6, title: 'Departure', desc: 'Johari Bazaar shopping, airport drop' },
    ],
  },
  {
    tourId: 2, featured: true,
    title: 'Kashmir — Heaven on Earth',
    destination: 'Srinagar – Gulmarg – Pahalgam', state: 'Jammu & Kashmir',
    region: 'North India', category: 'Hill Station', days: 7, nights: 6,
    price: { budget: 18000, midRange: 35000, luxury: 70000 },
    rating: 4.9, reviews: 2100,
    img: 'https://images.unsplash.com/photo-1609766857630-4a6b5b14c3a3?w=600&q=80',
    highlights: ['Dal Lake houseboat stay', 'Gulmarg gondola ride', 'Betaab Valley Pahalgam', 'Mughal Gardens', 'Shikara ride'],
    includes: ['Houseboat 1 night', 'Shikara ride', 'Breakfast & Dinner', 'AC Transport', 'Guide'],
    bestSeason: ['Apr', 'May', 'Jun', 'Sep', 'Oct', 'Dec', 'Jan'],
    ai: { trend: 'rising', msg: '⚠️ Summer rush! Book now before prices spike.' },
    itinerary: [],
  },
  {
    tourId: 3, featured: true,
    title: 'Himalayan Bliss — Manali & Spiti',
    destination: 'Manali – Spiti Valley', state: 'Himachal Pradesh',
    region: 'North India', category: 'Adventure', days: 8, nights: 7,
    price: { budget: 15000, midRange: 28000, luxury: 55000 },
    rating: 4.9, reviews: 890,
    img: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&q=80',
    highlights: ['Rohtang Pass snow', 'Chandratal Lake camping', 'Key Monastery', 'Hampta Pass trek', 'Solang Valley adventure'],
    includes: ['Camping & hotels', 'Jeep safari', 'All meals', 'Guide', 'Permits'],
    bestSeason: ['Jun', 'Jul', 'Aug', 'Sep'],
    ai: { trend: 'stable', msg: '📊 Stable prices. Good time to book.' },
    itinerary: [],
  },

  // ── SOUTH INDIA ──────────────────────────────────────
  {
    tourId: 4, featured: true,
    title: 'Kerala Backwaters & Spice Trail',
    destination: 'Kochi – Alleppey – Munnar – Thekkady', state: 'Kerala',
    region: 'South India', category: 'Beach', days: 7, nights: 6,
    price: { budget: 14000, midRange: 26000, luxury: 52000 },
    rating: 4.8, reviews: 1870,
    img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&q=80',
    highlights: ['Houseboat in backwaters', 'Munnar tea gardens', 'Kathakali dance show', 'Chinese fishing nets Kochi', 'Periyar wildlife'],
    includes: ['Houseboat 1 night', 'All meals', 'AC Transport', 'Spice garden tour', 'Guide'],
    bestSeason: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
    ai: { trend: 'falling', msg: '✅ Off-peak! Prices dipping — save up to 12%.' },
    itinerary: [],
  },
  {
    tourId: 11,
    title: 'Coorg & Wayanad — Coffee Trails',
    destination: 'Coorg – Wayanad', state: 'Karnataka / Kerala',
    region: 'South India', category: 'Adventure', days: 5, nights: 4,
    price: { budget: 10000, midRange: 18000, luxury: 36000 },
    rating: 4.7, reviews: 760,
    img: 'https://images.unsplash.com/photo-1594818379496-da1e345b0ded?w=600&q=80',
    highlights: ['Coffee plantation stay', 'Abbey Falls', 'Dubare elephant camp', 'Chembra Peak trek', 'Banasura dam'],
    includes: ['Plantation resort', 'Breakfast', 'Trekking guide', 'Transport'],
    bestSeason: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
    ai: { trend: 'stable', msg: '📊 Stable pricing — book any time.' },
    itinerary: [],
  },
  {
    tourId: 13,
    title: 'Tamil Nadu Temple Circuit',
    destination: 'Chennai – Madurai – Rameswaram – Kanyakumari', state: 'Tamil Nadu',
    region: 'South India', category: 'Spiritual', days: 8, nights: 7,
    price: { budget: 13000, midRange: 22000, luxury: 42000 },
    rating: 4.6, reviews: 980,
    img: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&q=80',
    highlights: ['Meenakshi Amman Temple Madurai', 'Rameshwaram pilgrimage', 'Kanyakumari sunrise', 'Brihadeeswarar Temple Thanjavur'],
    includes: ['AC Transport', 'Breakfast', 'Hotel', 'Guide', 'Temple entry'],
    bestSeason: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
    ai: { trend: 'stable', msg: '📊 Great value year-round.' },
    itinerary: [],
  },

  // ── WEST INDIA ───────────────────────────────────────
  {
    tourId: 5, featured: true,
    title: 'Goa — Sun, Sand & Spice',
    destination: 'North & South Goa', state: 'Goa',
    region: 'West India', category: 'Beach', days: 5, nights: 4,
    price: { budget: 8000, midRange: 16000, luxury: 35000 },
    rating: 4.6, reviews: 3200,
    img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&q=80',
    highlights: ['Baga & Calangute Beach', 'Dudhsagar Falls', 'Old Goa UNESCO churches', 'Spice plantation tour', 'Anjuna flea market'],
    includes: ['Beach resort', 'Breakfast', 'North & South Goa tour', 'Dudhsagar trip'],
    bestSeason: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
    ai: { trend: 'rising', msg: '⚠️ Peak season! Book immediately.' },
    itinerary: [],
  },
  {
    tourId: 6, featured: true,
    title: 'Rajasthan Royal Desert Safari',
    destination: 'Jaisalmer – Jodhpur – Udaipur', state: 'Rajasthan',
    region: 'West India', category: 'Heritage', days: 8, nights: 7,
    price: { budget: 16000, midRange: 30000, luxury: 65000 },
    rating: 4.8, reviews: 1560,
    img: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600&q=80',
    highlights: ['Thar Desert camel safari', 'Sam Sand Dunes camping', 'Mehrangarh Fort Jodhpur', 'Lake Pichola Udaipur', 'Rajasthani folk music & dance'],
    includes: ['Desert tent camping', 'Camel safari', 'Heritage hotel', 'Breakfast & Dinner', 'AC Transport', 'Guide'],
    bestSeason: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
    ai: { trend: 'rising', msg: '⚠️ Winter peak season approaching!' },
    itinerary: [],
  },

  // ── EAST INDIA ───────────────────────────────────────
  {
    tourId: 9,
    title: 'Sundarbans Wildlife Expedition',
    destination: 'Sundarbans Delta', state: 'West Bengal',
    region: 'East India', category: 'Wildlife', days: 3, nights: 2,
    price: { budget: 6000, midRange: 12000, luxury: 24000 },
    rating: 4.5, reviews: 430,
    img: 'https://images.unsplash.com/photo-1549366021-119453228ae3?w=600&q=80',
    highlights: ['Royal Bengal Tiger spotting', 'Boat safari through mangroves', 'Bird watching', 'Village visit', 'Sunset on delta'],
    includes: ['Boat safari', 'Forest lodge', 'All meals', 'Forest guide', 'Entry permits'],
    bestSeason: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
    ai: { trend: 'stable', msg: '📊 Limited slots — book in advance!' },
    itinerary: [],
  },
  {
    tourId: 10,
    title: 'Darjeeling & Sikkim — Tea & Peaks',
    destination: 'Darjeeling – Gangtok – Pelling', state: 'West Bengal / Sikkim',
    region: 'East India', category: 'Hill Station', days: 7, nights: 6,
    price: { budget: 12000, midRange: 22000, luxury: 44000 },
    rating: 4.7, reviews: 1050,
    img: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&q=80',
    highlights: ['UNESCO Toy Train ride', 'Tiger Hill sunrise over Kanchenjunga', 'Tsomgo Lake', 'Rumtek Monastery', 'Tea garden visit'],
    includes: ['Toy train ride', 'Hotel', 'Breakfast', 'Transport', 'Guide'],
    bestSeason: ['Mar', 'Apr', 'May', 'Sep', 'Oct', 'Nov'],
    ai: { trend: 'rising', msg: '⚠️ Spring surge! Book soon.' },
    itinerary: [],
  },

  // ── NORTHEAST INDIA ──────────────────────────────────
  {
    tourId: 7,
    title: 'Meghalaya — Abode of Clouds',
    destination: 'Shillong – Cherrapunji – Dawki', state: 'Meghalaya',
    region: 'Northeast India', category: 'Adventure', days: 6, nights: 5,
    price: { budget: 13000, midRange: 23000, luxury: 45000 },
    rating: 4.9, reviews: 720,
    img: 'https://images.unsplash.com/photo-1609340190958-12a87e1e5ef4?w=600&q=80',
    highlights: ['Double decker living root bridges', 'Dawki crystal clear river', 'Mawsmai caves', 'Nohkalikai Falls', 'Elephant Falls Shillong'],
    includes: ['Homestay & hotel', 'Breakfast', 'Transport', 'Trek guide', 'Permits'],
    bestSeason: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
    ai: { trend: 'falling', msg: '✅ Off-peak discount available! Save 8%.' },
    itinerary: [],
  },
  {
    tourId: 8,
    title: 'Assam & Kaziranga Wildlife Trail',
    destination: 'Guwahati – Kaziranga – Majuli', state: 'Assam',
    region: 'Northeast India', category: 'Wildlife', days: 5, nights: 4,
    price: { budget: 11000, midRange: 20000, luxury: 40000 },
    rating: 4.7, reviews: 540,
    img: 'https://images.unsplash.com/photo-1550681560-af9bc1cb339e?w=600&q=80',
    highlights: ['One-horned rhino jeep safari', 'Elephant back safari', 'Majuli river island', 'Brahmaputra river cruise', 'Kamakhya Temple Guwahati'],
    includes: ['Jungle resort', 'Jeep safari x2', 'Elephant safari', 'All meals', 'Guide'],
    bestSeason: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'],
    ai: { trend: 'stable', msg: '📊 Consistent pricing year-round.' },
    itinerary: [],
  },

  // ── CENTRAL INDIA ────────────────────────────────────
  {
    tourId: 12,
    title: 'Madhya Pradesh Tiger Land',
    destination: 'Kanha – Bandhavgarh – Pench', state: 'Madhya Pradesh',
    region: 'Central India', category: 'Wildlife', days: 7, nights: 6,
    price: { budget: 18000, midRange: 32000, luxury: 65000 },
    rating: 4.8, reviews: 890,
    img: 'https://images.unsplash.com/photo-1562016600-ece13e8ba570?w=600&q=80',
    highlights: ['Bengal tiger sighting', 'Night jungle safari', 'Baiga tribal village visit', 'Leopard spotting', 'Bird watching'],
    includes: ['Jungle lodge', 'All meals', 'Jeep safari x4', 'Expert naturalist', 'Park entry'],
    bestSeason: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'],
    ai: { trend: 'rising', msg: '⚠️ Tiger season! Slots filling fast!' },
    itinerary: [],
  },
];

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    await Tour.deleteMany({});
    console.log('🗑️  Cleared existing tours');

    await Tour.insertMany(tours);
    console.log(`✅ Seeded ${tours.length} Pan India tours successfully!\n`);
    console.log('Tours seeded:');
    tours.forEach(t => console.log(`  ${t.tourId}. ${t.title} (${t.region})`));

    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
})();
