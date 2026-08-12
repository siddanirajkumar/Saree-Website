export const CATEGORIES = [
  { id: 'all', name: 'All Collection', count: 12 },
  { id: 'silk', name: 'Royal Silk', icon: 'Sparkles' },
  { id: 'wedding', name: 'Heritage Bridal', icon: 'Heart' },
  { id: 'designer', name: 'Couture Saree', icon: 'Crown' },
  { id: 'lehengas', name: 'Luxury Lehenga', icon: 'Sparkles' },
  { id: 'gowns', name: 'Editorial Gown', icon: 'Layers' },
];

export const OCCASIONS = [
  { id: 'wedding', name: 'Grand Wedding', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1000' },
  { id: 'reception', name: 'Royal Reception', image: 'https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?q=80&w=1000' },
  { id: 'cocktail', name: 'Cocktail Soiree', image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=1000' },
  { id: 'festival', name: 'Festive Luxury', image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000' },
  { id: 'haldi', name: 'Golden Haldi', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1000' },
  { id: 'mehendi', name: 'Intricate Mehendi', image: 'https://images.unsplash.com/photo-1603968331370-7b96d3db1ab3?q=80&w=1000' }
];

export const SAREES_DATA = [
  {
    id: 'sabyasachi-heritage-crimson',
    name: 'Varanasi Brocade Heritage Saree in Crimson',
    category: 'wedding',
    price: 185000,
    originalPrice: 215000,
    rating: 4.9,
    reviewsCount: 64,
    description: 'A masterpiece from our heritage loom, this Crimson Banarasi Silk Saree features authentic 24-karat gold zari weave in traditional floral bootis. Worn by royalty, it embodies the ultimate luxury editorial statement for grand Indian weddings.',
    features: {
      fabric: 'Pure Banarasi Katan Silk',
      work: 'Fine 24K Gold Zari Brocade hand-loom',
      occasion: 'Bridal / Grand Wedding',
      color: 'Crimson Red',
      weight: '950 grams',
      origin: 'Varanasi, India',
      care: 'Dry Clean Only. Store in muslin wrap.',
      shipping: 'Ships in 7-10 business days (Worldwide)'
    },
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800',
      'https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?q=80&w=800',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800'
    ],
    colorVariants: [
      { name: 'Crimson Red', hex: '#A31D1D' },
      { name: 'Emerald Green', hex: '#0B5345' },
      { name: 'Royal Magenta', hex: '#8E44AD' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true,
    views360: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800',
      'https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?q=80&w=800',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800'
    ]
  },
  {
    id: 'kanjivaram-antique-gold',
    name: 'Kanjivaram Silk Saree in Antique Gold & Emerald',
    category: 'silk',
    price: 145000,
    originalPrice: 160000,
    rating: 4.8,
    reviewsCount: 38,
    description: 'Woven with high-density pure mulberry silk yarns, this Kanjivaram features an antique gold thread border contrasting with deep emerald green. The pallu showcases traditional temple borders and peacock motifs.',
    features: {
      fabric: 'Pure Mulberry Silk',
      work: 'Kanchipuram Handloom Zari border',
      occasion: 'Reception / Festive Puja',
      color: 'Emerald & Gold',
      weight: '820 grams',
      origin: 'Kanchipuram, Tamil Nadu',
      care: 'Dry Clean Only.',
      shipping: 'Ships in 3-5 business days'
    },
    images: [
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800'
    ],
    colorVariants: [
      { name: 'Emerald & Gold', hex: '#0E6251' },
      { name: 'Maroon & Gold', hex: '#641E16' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true,
    views360: [
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800'
    ]
  },
  {
    id: 'organza-blossom-pink',
    name: 'Hand-Painted Floral Organza Saree in Blossom Pink',
    category: 'designer',
    price: 98000,
    originalPrice: 110000,
    rating: 4.7,
    reviewsCount: 22,
    description: 'An ethereal creation made of premium sheer glass organza. This saree is hand-painted by master artisans with delicate pastel flowers, finished with hand-embroidered pearl scalloped borders and a matching silk blouse.',
    features: {
      fabric: 'Sheer Italian Organza Silk',
      work: 'Hand-painted floral motifs & pearl beadwork border',
      occasion: 'Cocktail / High Tea / Mehendi',
      color: 'Blossom Pink',
      weight: '450 grams',
      origin: 'Kolkata, India',
      care: 'Dry Clean Only. Keep away from perfumes.',
      shipping: 'Ships in 5-7 business days'
    },
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800',
      'https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?q=80&w=800',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800'
    ],
    colorVariants: [
      { name: 'Blossom Pink', hex: '#FADBD8' },
      { name: 'Mint Green', hex: '#D5F5E3' },
      { name: 'Lavender Mist', hex: '#EBDEF0' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true
  },
  {
    id: 'royal-velvet-lehenga',
    name: 'Sabyasachi Style Zardozi Lehenga in Deep Wine',
    category: 'lehengas',
    price: 320000,
    originalPrice: 350000,
    rating: 5.0,
    reviewsCount: 45,
    description: 'Crafted in premium silk-velvet with an majestic flair of 5 meters, this lehenga features intensive zardozi embroidery with micro-pearls and dabka work. Includes dual dupattas—one in silk velvet and one in delicate sheer tulle.',
    features: {
      fabric: 'Royal Micro Velvet & Sheer Tulle',
      work: 'Heavy hand-embroidered Zardozi & Dabka work',
      occasion: 'Bridal Lehenga / Grand Wedding Reception',
      color: 'Deep Wine',
      weight: '3200 grams',
      origin: 'Delhi Couture House, India',
      care: 'Professional Dry Clean Only. Store flat.',
      shipping: 'Ships in 15-20 business days (Custom tailoring)'
    },
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800',
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800'
    ],
    colorVariants: [
      { name: 'Deep Wine', hex: '#4A1525' },
      { name: 'Midnight Blue', hex: '#1B263B' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true
  },
  {
    id: 'chikankari-georgette-ivory',
    name: 'Lucknowi Chikankari Georgette Saree in Ivory',
    category: 'designer',
    price: 120000,
    originalPrice: 135000,
    rating: 4.9,
    reviewsCount: 29,
    description: 'An elegant presentation of authentic Lucknow hand-embroidered Chikankari on pure georgette. Adorned with delicate Mukaish silver sequins that shimmer with every movement, creating a glamorous luxury look.',
    features: {
      fabric: 'Pure Viscose Georgette',
      work: 'Authentic Lucknow Chikankari hand embroidery with silver Mukaish',
      occasion: 'Reception / Festive Gala',
      color: 'Ivory White',
      weight: '700 grams',
      origin: 'Lucknow, India',
      care: 'Dry Clean Only. Refold regularly to preserve structure.',
      shipping: 'Ships in 4-6 business days'
    },
    images: [
      'https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?q=80&w=800',
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800'
    ],
    colorVariants: [
      { name: 'Ivory White', hex: '#FDFEFE' },
      { name: 'Peach Cream', hex: '#FDF2E9' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true
  },
  {
    id: 'modern-fusion-gown-emerald',
    name: 'Draped Pre-Stitched Couture Saree Gown',
    category: 'gowns',
    price: 165000,
    originalPrice: 180000,
    rating: 4.8,
    reviewsCount: 17,
    description: 'Bridging the gap between ethnic grace and western luxury. This draped saree-gown is made from premium satin crepe with a structured corset bodice hand-embroidered with glass bugle beads and crystals.',
    features: {
      fabric: 'Premium Silk Satin Crepe',
      work: 'Hand-sewn crystal corset, pre-draped luxury pleats',
      occasion: 'Cocktail / Wedding Sangeet',
      color: 'Emerald Teal',
      weight: '1100 grams',
      origin: 'Mumbai Couture, India',
      care: 'Dry Clean Only.',
      shipping: 'Ships in 10-12 business days'
    },
    images: [
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800'
    ],
    colorVariants: [
      { name: 'Emerald Teal', hex: '#005F53' },
      { name: 'Midnight Black', hex: '#1A1A1A' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true
  },
  {
    id: 'patola-double-ikat',
    name: 'Patan Double Ikat Silk Saree in Vermillion',
    category: 'silk',
    price: 260000,
    originalPrice: 295000,
    rating: 5.0,
    reviewsCount: 14,
    description: 'An ultimate heirloom. This Patan Patola double ikat silk saree requires 6 months of precision weaving. Hand-dyed in organic natural colors, featuring traditional elephant (Kunjar) and parrot (Popat) motifs.',
    features: {
      fabric: 'Pure Mulberry Silk (Double Ikat)',
      work: 'Authentic Patan Double Ikat weaving with organic dyes',
      occasion: 'Heirloom / Heritage Wedding',
      color: 'Vermillion Red & Mustard',
      weight: '800 grams',
      origin: 'Patan, Gujarat',
      care: 'Dry Clean Only. Iron on reverse with low heat.',
      shipping: 'Ships in 5-7 business days'
    },
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800',
      'https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?q=80&w=800'
    ],
    colorVariants: [
      { name: 'Vermillion Mustard', hex: '#D35400' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true
  },
  {
    id: 'modern-sequin-champagne',
    name: 'Champagne Shimmer Sequin Cocktail Saree',
    category: 'gowns',
    price: 85000,
    originalPrice: 95000,
    rating: 4.6,
    reviewsCount: 31,
    description: 'Designed for the modern muse, this saree features rows of micro-sequins stitched on premium fluid georgette. It catches light from every angle, making it the perfect piece for cocktail receptions and sangeet parties.',
    features: {
      fabric: 'Fluid Micro Georgette',
      work: 'All-over premium micro-sequins & satin lining',
      occasion: 'Cocktail / Party Wear / Sangeet',
      color: 'Champagne Gold',
      weight: '1200 grams',
      origin: 'Surat Couture, India',
      care: 'Dry Clean Only. Do not fold tightly.',
      shipping: 'Ships in 2-3 business days'
    },
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800',
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800'
    ],
    colorVariants: [
      { name: 'Champagne Gold', hex: '#E5D3B3' },
      { name: 'Rose Pink', hex: '#E8A7A1' },
      { name: 'Classic Silver', hex: '#D1D5DB' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true
  }
];

export const REVIEWS_MOCK = [
  {
    id: 'rev-1',
    userName: 'Aishwarya R.',
    rating: 5,
    date: '2026-06-15',
    content: 'Absolutely breathtaking! The 24k gold zari is extremely delicate and gives a beautiful, royal shimmer under warm lights. The custom blouse fitting was perfect. True Sabyasachi tier quality!',
    verified: true,
    photos: ['https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?q=80&w=150']
  },
  {
    id: 'rev-2',
    userName: 'Priya S.',
    rating: 4,
    date: '2026-07-02',
    content: 'The drape of this silk is incredibly soft. The gold thread is intricate. Delivery was delayed by 2 days, but customer support on WhatsApp was extremely helpful and kept me updated. Recommended!',
    verified: true,
    photos: []
  },
  {
    id: 'rev-3',
    userName: 'Meera K.',
    rating: 5,
    date: '2026-07-10',
    content: 'Stunning piece. It looks even more beautiful in person than in the photos. The packaging was immaculate—came in a premium velvet box with custom fabric covers to preserve the zari.',
    verified: true,
    photos: ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=150']
  }
];
