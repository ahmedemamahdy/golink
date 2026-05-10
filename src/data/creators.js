// Mock creators data — used by marketplace, public profiles, dashboards
// Avatars use UI-Avatars (no external deps, just initials with brand color)
const avatar = (name, bg = '1B4D5C') =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${bg}&color=fff&bold=true&size=256`

export const CATEGORIES = [
  'Fashion', 'Beauty', 'Lifestyle', 'Food', 'Travel', 'Tech', 'Fitness', 'Business', 'Gaming'
]

export const creators = [
  {
    id: 'sara_kw',
    username: 'sara_kw',
    name: 'Sara Al-Rashidi',
    nameAr: 'سارة الرشيدي',
    bio: 'Fashion & Lifestyle Creator | Kuwait',
    bioAr: 'مبدعة محتوى أزياء وأسلوب حياة | الكويت',
    category: 'Fashion',
    location: 'Kuwait',
    flag: '🇰🇼',
    followers: 185000,
    rating: 4.9,
    reviews: 47,
    verified: true,
    available: true,
    responseHrs: 4,
    completedCampaigns: 38,
    engagementRate: 6.8,
    startingPrice: 250,
    avatar: avatar('Sara Al-Rashidi', '2A7B8E'),
    cover: 'linear-gradient(135deg, #1B4D5C 0%, #2A7B8E 100%)',
    socials: { instagram: 'sara_kw', tiktok: 'sara_kw', snapchat: 'sara_kw', youtube: 'sarakw' },
    services: [
      { title: 'Instagram Reel', titleAr: 'ريل إنستغرام', price: 150, currency: 'KD' },
      { title: 'TikTok Video', titleAr: 'فيديو تيك توك', price: 100, currency: 'KD' },
      { title: 'Story Package (3 stories)', titleAr: 'باقة ٣ ستوريز', price: 75, currency: 'KD' },
      { title: 'Full Campaign (Reel + 5 Stories)', titleAr: 'حملة كاملة', price: 350, currency: 'KD' }
    ],
    customLinks: [
      { title: 'Book Me for Collaborations', titleAr: 'احجزني لتعاون', url: '#book' },
      { title: 'My Latest YouTube Video', titleAr: 'آخر فيديوهاتي على يوتيوب', url: '#yt' },
      { title: 'Shop My Favorites', titleAr: 'تسوق مفضلاتي', url: '#shop' }
    ],
    audience: { female: 78, male: 22, age1824: 35, age2534: 45, age3544: 15, age45: 5 }
  },
  {
    id: 'ahmad_kw',
    username: 'ahmad_kw',
    name: 'Ahmad Al-Mutairi',
    nameAr: 'أحمد المطيري',
    bio: 'Tech reviews, gaming setups & gulf tech news',
    bioAr: 'مراجعات تقنية، ألعاب، وأخبار التكنولوجيا في الخليج',
    category: 'Tech',
    location: 'Kuwait',
    flag: '🇰🇼',
    followers: 92000,
    rating: 4.7,
    reviews: 31,
    verified: true,
    available: true,
    responseHrs: 6,
    completedCampaigns: 22,
    engagementRate: 5.4,
    startingPrice: 180,
    avatar: avatar('Ahmad Al-Mutairi', '1B4D5C'),
    cover: 'linear-gradient(135deg, #143842 0%, #1B4D5C 100%)',
    socials: { instagram: 'ahmad_kw', tiktok: 'ahmad_kw', youtube: 'ahmadkwtech' },
    services: [
      { title: 'YouTube Tech Review', titleAr: 'مراجعة على يوتيوب', price: 280, currency: 'KD' },
      { title: 'Instagram Reel', titleAr: 'ريل إنستغرام', price: 120, currency: 'KD' },
      { title: 'Sponsored Story Set', titleAr: 'باقة ستوريز', price: 80, currency: 'KD' }
    ],
    customLinks: [
      { title: 'Latest Tech Review', titleAr: 'آخر مراجعة', url: '#yt' },
      { title: 'My Gaming Setup', titleAr: 'إعدادات الألعاب', url: '#setup' }
    ],
    audience: { female: 25, male: 75, age1824: 40, age2534: 40, age3544: 15, age45: 5 }
  },
  {
    id: 'noura_ksa',
    username: 'noura_ksa',
    name: 'Noura Al-Dosari',
    nameAr: 'نورة الدوسري',
    bio: 'Beauty & skincare | Saudi Arabia',
    bioAr: 'تجميل وعناية بالبشرة | السعودية',
    category: 'Beauty',
    location: 'Saudi Arabia',
    flag: '🇸🇦',
    followers: 340000,
    rating: 4.8,
    reviews: 64,
    verified: true,
    available: true,
    responseHrs: 8,
    completedCampaigns: 51,
    engagementRate: 5.9,
    startingPrice: 450,
    avatar: avatar('Noura Al-Dosari', 'D4A843'),
    cover: 'linear-gradient(135deg, #2A7B8E 0%, #D4A843 100%)',
    socials: { instagram: 'noura_ksa', tiktok: 'noura_ksa', youtube: 'nouraksabeauty' },
    services: [
      { title: 'Instagram Reel', titleAr: 'ريل إنستغرام', price: 320, currency: 'SAR' },
      { title: 'Tutorial Video', titleAr: 'فيديو تعليمي', price: 600, currency: 'SAR' },
      { title: 'Story Package', titleAr: 'باقة ستوريز', price: 180, currency: 'SAR' }
    ],
    customLinks: [
      { title: 'Skincare Routine', titleAr: 'روتيني للبشرة', url: '#routine' },
      { title: 'Shop My Picks', titleAr: 'تسوقي اختياراتي', url: '#shop' }
    ],
    audience: { female: 92, male: 8, age1824: 30, age2534: 50, age3544: 18, age45: 2 }
  },
  {
    id: 'mohammed_kw',
    username: 'mohammed_kw',
    name: 'Mohammed Al-Shammari',
    nameAr: 'محمد الشمري',
    bio: 'Where to eat in Kuwait — honest food reviews',
    bioAr: 'وين نأكل في الكويت — مراجعات صادقة',
    category: 'Food',
    location: 'Kuwait',
    flag: '🇰🇼',
    followers: 67000,
    rating: 4.5,
    reviews: 28,
    verified: true,
    available: true,
    responseHrs: 12,
    completedCampaigns: 19,
    engagementRate: 7.2,
    startingPrice: 90,
    avatar: avatar('Mohammed Al-Shammari', 'E87722'),
    cover: 'linear-gradient(135deg, #E87722 0%, #C9631A 100%)',
    socials: { instagram: 'mohammed_kw', tiktok: 'mohammed_kw', snapchat: 'm_kwfood' },
    services: [
      { title: 'Restaurant Review Reel', titleAr: 'ريل مراجعة مطعم', price: 90, currency: 'KD' },
      { title: 'Story Visit Coverage', titleAr: 'تغطية زيارة', price: 60, currency: 'KD' }
    ],
    customLinks: [
      { title: 'My Top 10 Restaurants', titleAr: 'أفضل ١٠ مطاعم', url: '#top10' }
    ],
    audience: { female: 45, male: 55, age1824: 25, age2534: 50, age3544: 20, age45: 5 }
  },
  {
    id: 'fatima_ksa',
    username: 'fatima_ksa',
    name: 'Fatima Al-Harbi',
    nameAr: 'فاطمة الحربي',
    bio: 'Lifestyle & travel from Riyadh',
    bioAr: 'نمط حياة وسفر من الرياض',
    category: 'Lifestyle',
    location: 'Saudi Arabia',
    flag: '🇸🇦',
    followers: 210000,
    rating: 4.9,
    reviews: 53,
    verified: true,
    available: false,
    responseHrs: 24,
    completedCampaigns: 42,
    engagementRate: 6.1,
    startingPrice: 320,
    avatar: avatar('Fatima Al-Harbi', '2A7B8E'),
    cover: 'linear-gradient(135deg, #1B4D5C 0%, #143842 100%)',
    socials: { instagram: 'fatima_ksa', tiktok: 'fatima_ksa', youtube: 'fatimaksa' },
    services: [
      { title: 'Instagram Reel', titleAr: 'ريل إنستغرام', price: 280, currency: 'SAR' },
      { title: 'Travel Vlog', titleAr: 'فلوق سفر', price: 750, currency: 'SAR' }
    ],
    customLinks: [
      { title: 'Travel Diary', titleAr: 'مذكرة السفر', url: '#diary' }
    ],
    audience: { female: 70, male: 30, age1824: 30, age2534: 45, age3544: 20, age45: 5 }
  },
  {
    id: 'khalid_kw',
    username: 'khalid_kw',
    name: 'Khalid Al-Enezi',
    nameAr: 'خالد العنزي',
    bio: 'Fitness coach | Workout plans | Kuwait',
    bioAr: 'مدرب لياقة | خطط تمرين | الكويت',
    category: 'Fitness',
    location: 'Kuwait',
    flag: '🇰🇼',
    followers: 45000,
    rating: 4.3,
    reviews: 14,
    verified: false,
    available: true,
    responseHrs: 18,
    completedCampaigns: 8,
    engagementRate: 4.8,
    startingPrice: 75,
    avatar: avatar('Khalid Al-Enezi', '555555'),
    cover: 'linear-gradient(135deg, #555 0%, #1A1A1A 100%)',
    socials: { instagram: 'khalid_kw', tiktok: 'khalid_kw' },
    services: [
      { title: 'Workout Reel', titleAr: 'ريل تمرين', price: 75, currency: 'KD' }
    ],
    customLinks: [
      { title: 'Get My Workout Plan', titleAr: 'احصل على خطة التمرين', url: '#plan' }
    ],
    audience: { female: 35, male: 65, age1824: 35, age2534: 45, age3544: 15, age45: 5 }
  },
  {
    id: 'lama_kw',
    username: 'lama_kw',
    name: 'Lama Al-Salem',
    nameAr: 'لمى السالم',
    bio: 'Modest fashion & accessories | Kuwait',
    bioAr: 'موضة محتشمة وإكسسوارات | الكويت',
    category: 'Fashion',
    location: 'Kuwait',
    flag: '🇰🇼',
    followers: 128000,
    rating: 4.6,
    reviews: 36,
    verified: true,
    available: true,
    responseHrs: 6,
    completedCampaigns: 27,
    engagementRate: 6.4,
    startingPrice: 200,
    avatar: avatar('Lama Al-Salem', 'D4A843'),
    cover: 'linear-gradient(135deg, #D4A843 0%, #E87722 100%)',
    socials: { instagram: 'lama_kw', tiktok: 'lama_kw', snapchat: 'lamakw' },
    services: [
      { title: 'Instagram Reel', titleAr: 'ريل إنستغرام', price: 200, currency: 'KD' },
      { title: 'Try-On Story Set', titleAr: 'باقة تجارب ستوري', price: 130, currency: 'KD' }
    ],
    customLinks: [
      { title: 'Latest Outfits', titleAr: 'آخر الإطلالات', url: '#outfits' }
    ],
    audience: { female: 88, male: 12, age1824: 28, age2534: 50, age3544: 18, age45: 4 }
  },
  {
    id: 'yousef_ksa',
    username: 'yousef_ksa',
    name: 'Yousef Al-Qahtani',
    nameAr: 'يوسف القحطاني',
    bio: 'Business & startups in the Gulf',
    bioAr: 'الأعمال والشركات الناشئة في الخليج',
    category: 'Business',
    location: 'Saudi Arabia',
    flag: '🇸🇦',
    followers: 78000,
    rating: 4.4,
    reviews: 21,
    verified: true,
    available: true,
    responseHrs: 10,
    completedCampaigns: 16,
    engagementRate: 4.2,
    startingPrice: 220,
    avatar: avatar('Yousef Al-Qahtani', '1B4D5C'),
    cover: 'linear-gradient(135deg, #143842 0%, #2A7B8E 100%)',
    socials: { instagram: 'yousef_ksa', twitter: 'yousef_ksa', youtube: 'yousefksabiz' },
    services: [
      { title: 'Sponsored Tweet Thread', titleAr: 'سلسلة تغريدات', price: 220, currency: 'SAR' },
      { title: 'YouTube Sponsorship', titleAr: 'إعلان على يوتيوب', price: 800, currency: 'SAR' }
    ],
    customLinks: [
      { title: 'My Newsletter', titleAr: 'النشرة الأسبوعية', url: '#newsletter' }
    ],
    audience: { female: 30, male: 70, age1824: 15, age2534: 50, age3544: 25, age45: 10 }
  },
  {
    id: 'reem_kw',
    username: 'reem_kw',
    name: 'Reem Al-Ajmi',
    nameAr: 'ريم العجمي',
    bio: 'Mom blogger | Kids fashion & home',
    bioAr: 'مدونة أمومة | أزياء أطفال وبيت',
    category: 'Lifestyle',
    location: 'Kuwait',
    flag: '🇰🇼',
    followers: 156000,
    rating: 4.8,
    reviews: 41,
    verified: true,
    available: true,
    responseHrs: 5,
    completedCampaigns: 33,
    engagementRate: 5.7,
    startingPrice: 180,
    avatar: avatar('Reem Al-Ajmi', '2A7B8E'),
    cover: 'linear-gradient(135deg, #2A7B8E 0%, #1B4D5C 100%)',
    socials: { instagram: 'reem_kw', tiktok: 'reem_kw' },
    services: [
      { title: 'Family Reel', titleAr: 'ريل عائلي', price: 180, currency: 'KD' },
      { title: 'Story Package', titleAr: 'باقة ستوريز', price: 100, currency: 'KD' }
    ],
    customLinks: [{ title: 'My Mom Tips', titleAr: 'نصائحي للأمهات', url: '#tips' }],
    audience: { female: 85, male: 15, age2534: 55, age3544: 30, age1824: 10, age45: 5 }
  },
  {
    id: 'abdullah_ksa',
    username: 'abdullah_ksa',
    name: 'Abdullah Al-Otaibi',
    nameAr: 'عبدالله العتيبي',
    bio: 'Cars, racing, automotive reviews',
    bioAr: 'سيارات، سباقات، مراجعات سيارات',
    category: 'Lifestyle',
    location: 'Saudi Arabia',
    flag: '🇸🇦',
    followers: 285000,
    rating: 4.7,
    reviews: 49,
    verified: true,
    available: true,
    responseHrs: 8,
    completedCampaigns: 36,
    engagementRate: 6.5,
    startingPrice: 400,
    avatar: avatar('Abdullah Al-Otaibi', '1B4D5C'),
    cover: 'linear-gradient(135deg, #1A1A1A 0%, #1B4D5C 100%)',
    socials: { instagram: 'abdullah_ksa', tiktok: 'abdullah_ksa', youtube: 'abdullahcars' },
    services: [
      { title: 'Car Review Reel', titleAr: 'ريل مراجعة سيارة', price: 400, currency: 'SAR' },
      { title: 'YouTube Long-form', titleAr: 'فيديو يوتيوب طويل', price: 1200, currency: 'SAR' }
    ],
    customLinks: [{ title: 'Latest Review', titleAr: 'آخر مراجعة', url: '#review' }],
    audience: { female: 12, male: 88, age1824: 30, age2534: 45, age3544: 20, age45: 5 }
  },
  {
    id: 'dalal_kw',
    username: 'dalal_kw',
    name: 'Dalal Al-Kandari',
    nameAr: 'دلال الكندري',
    bio: 'Home cooking, Kuwaiti cuisine, recipes',
    bioAr: 'طبخ بيتي، أكلات كويتية، وصفات',
    category: 'Food',
    location: 'Kuwait',
    flag: '🇰🇼',
    followers: 98000,
    rating: 4.7,
    reviews: 33,
    verified: true,
    available: true,
    responseHrs: 7,
    completedCampaigns: 24,
    engagementRate: 7.0,
    startingPrice: 130,
    avatar: avatar('Dalal Al-Kandari', 'E87722'),
    cover: 'linear-gradient(135deg, #E87722 0%, #D4A843 100%)',
    socials: { instagram: 'dalal_kw', tiktok: 'dalal_kw', youtube: 'dalalkitchen' },
    services: [
      { title: 'Recipe Video', titleAr: 'فيديو وصفة', price: 130, currency: 'KD' },
      { title: 'Sponsored Cookbook Mention', titleAr: 'إعلان كتاب طبخ', price: 250, currency: 'KD' }
    ],
    customLinks: [{ title: 'Buy My Cookbook', titleAr: 'اشترِ كتاب الطبخ', url: '#book' }],
    audience: { female: 80, male: 20, age2534: 40, age3544: 35, age1824: 15, age45: 10 }
  },
  {
    id: 'omar_kw',
    username: 'omar_kw',
    name: 'Omar Al-Sabah',
    nameAr: 'عمر الصباح',
    bio: 'Travel | Adventure | Dive logs',
    bioAr: 'سفر | مغامرات | غوص',
    category: 'Travel',
    location: 'Kuwait',
    flag: '🇰🇼',
    followers: 54000,
    rating: 4.5,
    reviews: 19,
    verified: true,
    available: true,
    responseHrs: 14,
    completedCampaigns: 12,
    engagementRate: 5.3,
    startingPrice: 110,
    avatar: avatar('Omar Al-Sabah', '2A7B8E'),
    cover: 'linear-gradient(135deg, #2A7B8E 0%, #1B4D5C 100%)',
    socials: { instagram: 'omar_kw', tiktok: 'omar_kw', youtube: 'omarexplores' },
    services: [
      { title: 'Travel Vlog', titleAr: 'فلوق سفر', price: 110, currency: 'KD' },
      { title: 'Destination Reel', titleAr: 'ريل وجهة', price: 80, currency: 'KD' }
    ],
    customLinks: [{ title: 'My Travel Map', titleAr: 'خريطة رحلاتي', url: '#map' }],
    audience: { female: 40, male: 60, age2534: 55, age1824: 25, age3544: 15, age45: 5 }
  }
]

export const getCreator = (idOrUsername) =>
  creators.find((c) => c.id === idOrUsername || c.username === idOrUsername)

// Mock currently logged-in creator
export const currentCreator = creators[0]
