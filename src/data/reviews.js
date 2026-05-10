// Mock reviews — used by creator/reviews page and creator profile reviews tab
export const reviews = [
  {
    id: 'rv-1',
    creatorId: 'sara_kw',
    brand: 'Al-Shaya Group',
    brandLogo: 'AS',
    rating: 5,
    comment: 'Sara delivered above expectations. Polished content, great communication, and on time. Would book again.',
    commentAr: 'سارة سلمت أكثر من المتوقع. محتوى مصقول، تواصل ممتاز، والتزام بالوقت. أكيد بنحجزها مرة ثانية.',
    date: '2026-04-30',
    campaign: 'Spring Lookbook'
  },
  {
    id: 'rv-2',
    creatorId: 'sara_kw',
    brand: 'MediaHub Kuwait',
    brandLogo: 'MH',
    rating: 5,
    comment: 'Top-tier creator, very professional, content felt natural and on-brand.',
    commentAr: 'مبدعة من الطراز الأول، احترافية عالية، والمحتوى طبيعي ومتناسق مع البراند.',
    date: '2026-04-08',
    campaign: 'Ramadan Series'
  },
  {
    id: 'rv-3',
    creatorId: 'sara_kw',
    brand: 'Zain Kuwait',
    brandLogo: 'Z',
    rating: 5,
    comment: 'A pleasure working with Sara. Engagement on the post far exceeded benchmarks.',
    commentAr: 'تجربة ممتازة معاها. التفاعل على البوست تجاوز توقعاتنا.',
    date: '2026-03-30',
    campaign: '5G Launch'
  },
  {
    id: 'rv-4',
    creatorId: 'sara_kw',
    brand: 'Olivery',
    brandLogo: 'O',
    rating: 4,
    comment: 'Great work overall. Would have liked one more revision round but happy with the result.',
    commentAr: 'شغل ممتاز. كنا نتمنى جولة تعديل إضافية لكن النتيجة حلوة.',
    date: '2026-03-15',
    campaign: 'Promotional Video'
  },
  {
    id: 'rv-5',
    creatorId: 'sara_kw',
    brand: 'H&M Kuwait',
    brandLogo: 'H',
    rating: 5,
    comment: 'Sara understood the brief instantly and the reels performed amazingly. Highly recommend.',
    commentAr: 'فهمت البريف من أول مرة، والريلز أدت بشكل ممتاز. أنصح فيها.',
    date: '2026-02-20',
    campaign: 'Spring Drop'
  },
  {
    id: 'rv-6',
    creatorId: 'sara_kw',
    brand: 'Talabat',
    brandLogo: 'T',
    rating: 5,
    comment: 'Very responsive. Her audience engaged authentically with our promo.',
    commentAr: 'سريعة في الرد. جمهورها تفاعل بشكل طبيعي مع البرومو.',
    date: '2026-02-05',
    campaign: 'Discount Campaign'
  },
  {
    id: 'rv-7',
    creatorId: 'sara_kw',
    brand: 'Bayt Lothan',
    brandLogo: 'BL',
    rating: 5,
    comment: 'Beautiful coverage of our event. Drove real foot traffic.',
    commentAr: 'تغطية جميلة للحدث. جابت زوار فعليين.',
    date: '2026-04-06',
    campaign: 'Spring Bazaar'
  },
  {
    id: 'rv-8',
    creatorId: 'noura_ksa',
    brand: 'L\'Oreal Saudi',
    brandLogo: 'L',
    rating: 5,
    comment: 'Outstanding production quality. Engagement was exceptional.',
    commentAr: 'جودة إنتاج استثنائية. تفاعل ممتاز.',
    date: '2026-04-22',
    campaign: 'Skincare Launch'
  },
  {
    id: 'rv-9',
    creatorId: 'ahmad_kw',
    brand: 'Best Al Yousifi',
    brandLogo: 'BA',
    rating: 5,
    comment: 'Honest, thorough, and his audience trusts him.',
    commentAr: 'صادق، شامل، وجمهوره يثق فيه.',
    date: '2026-04-12',
    campaign: 'Laptop Launch'
  },
  {
    id: 'rv-10',
    creatorId: 'fatima_ksa',
    brand: 'Cenomi',
    brandLogo: 'C',
    rating: 5,
    comment: 'Worked with Fatima twice now — always a fantastic experience.',
    commentAr: 'اشتغلنا مع فاطمة مرتين — التجربة دايماً ممتازة.',
    date: '2026-03-28',
    campaign: 'Mall Activation'
  },
  {
    id: 'rv-11',
    creatorId: 'mohammed_kw',
    brand: 'Slider Station',
    brandLogo: 'SS',
    rating: 4,
    comment: 'Good engagement and authentic reviews. Would book again.',
    commentAr: 'تفاعل حلو ومراجعات صادقة. أكيد بنحجزه مرة ثانية.',
    date: '2026-03-10',
    campaign: 'New Menu Launch'
  },
  {
    id: 'rv-12',
    creatorId: 'lama_kw',
    brand: 'Lulu Hypermarket',
    brandLogo: 'LU',
    rating: 5,
    comment: 'Lama is a true professional. Punctual, creative, and easy to work with.',
    commentAr: 'لمى محترفة. ملتزمة، مبدعة، وسهلة بالتعامل.',
    date: '2026-02-28',
    campaign: 'Eid Collection'
  }
]

export const getCreatorReviews = (creatorId) => reviews.filter((r) => r.creatorId === creatorId)
