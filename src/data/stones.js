export const STONES = [
  { name: 'Carrara Marble',    type: 'Premium Marble',  sw: 'sw-marble',     desc: "The iconic white marble from Tuscany's Apuan Alps, celebrated for its pure white background and delicate grey veining. A timeless choice for flooring, countertops and feature walls that exudes classical luxury." },
  { name: 'Black Galaxy',      type: 'Granite',         sw: 'sw-bgalaxy',    desc: 'Sourced from Andhra Pradesh, this dramatic jet-black granite is scattered with golden bronzite crystals that glitter like stars. Polished to a mirror finish, it creates unforgettable interiors.' },
  { name: 'Grey Slate',        type: 'Slate Stone',     sw: 'sw-slate',      desc: 'Natural layered slate with refined grey tones and subtle texture. Ideal for contemporary feature walls, outdoor paving and bathroom floors. Its matte finish adds understated sophistication.' },
  { name: 'Tan Brown',         type: 'Granite',         sw: 'sw-tanbrown',   desc: "A warm-toned granite featuring an intricate mix of brown, amber and dark crystalline patterns. One of India's most loved granites for kitchen countertops and living room flooring." },
  { name: 'Black Onyx',        type: 'Premium Stone',   sw: 'sw-onyx',       desc: 'Ultra-deep black stone threaded with amber veining that glows magnificently when backlit. A prestige material for statement bar tops, reception desks and luxury accent walls.' },
  { name: 'Rajasthan White',   type: 'Marble',          sw: 'sw-rajwhite',   desc: 'Sourced from the quarries of Rajasthan, this pristine white marble with soft cream tones is a favourite for residential flooring and luxury hotel lobbies. Beautifully workable.' },
  { name: 'Kota Stone',        type: 'Limestone',       sw: 'sw-kotastone',  desc: 'A fine-grained limestone from Kota, Rajasthan, prized for its durability and non-slip surface. Excellent for outdoor patios, driveways, commercial flooring and wet areas.' },
  { name: 'Tandur Stone',      type: 'Limestone',       sw: 'sw-tandur',     desc: 'A natural limestone from the Tandur region with earthy brown and beige tones. Widely used in construction and landscaping for its durability and rustic aesthetic.' },
  { name: 'Kadappa Slab',      type: 'Limestone',       sw: 'sw-kadappa',    desc: "Dark grey to black limestone from Andhra Pradesh's Kadappa district. Hard-wearing and dense, ideal for flooring, window sills and garden paths." },
  { name: 'Limestone Classic', type: 'Limestone',       sw: 'sw-limstone',   desc: 'A versatile pale limestone with warm undertones. Its refined texture suits living areas, bathrooms and feature walls, offering a natural palette that complements any interior.' },
  { name: 'Red Granite',       type: 'Granite',         sw: 'sw-redgranite', desc: 'A bold, deep-red granite quarried from South India with a distinctive crystalline pattern. Provides a striking contrast in modern and traditional settings alike.' },
  { name: 'Green Marble',      type: 'Marble',          sw: 'sw-greenmarble',desc: 'Rare green marble with deep forest tones and white veining. A luxurious material for accent walls, bathroom surrounds and decorative panels that demand attention.' },
  { name: 'Rosa Marble',       type: 'Marble',          sw: 'sw-rosamar',    desc: 'Soft rose-pink marble with delicate grey-white veining. Introduces warmth and femininity into any space — stunning in master bathroom vanity tops and feature walls.' },
  { name: 'Black Pearl',       type: 'Granite',         sw: 'sw-blackpearl', desc: 'An enigmatic dark granite with subtle silver crystalline flecks that shimmer in light. Creates sophisticated monochrome interiors when paired with white walls and warm lighting.' },
  { name: 'Yellow Granite',    type: 'Granite',         sw: 'sw-yellowgran', desc: 'A vibrant golden-yellow granite full of energy. Its warm, sunny character enlivens exterior facades, boundary walls and outdoor entertaining areas.' },
  { name: 'White Carrara',     type: 'Premium Marble',  sw: 'sw-whitecarra', desc: 'The purest expression of Italian luxury — snow-white Carrara with near-invisible veining. For the connoisseur who demands nothing less than perfection in their countertops and flooring.' },
];

export const FEATURED_STONES = STONES.slice(0, 5);

export const HERO_STATS = [
  { number: '500+',  label: 'Stone Varieties', id: 'statCount', animate: true },
  { number: '4.9 \u2605', label: 'Google Rating' },
  { number: 'Free',  label: 'Delivery Available' },
  { number: '9\u20138 PM', label: 'Open Daily' },
];

export const MARQUEE_ITEMS = [
  'Italian Marble', 'Black Galaxy Granite', 'Rajasthan White', 'Kota Stone',
  'Tandur Stone', 'Kadappa Slab', 'Floor Tiles', 'Wall Cladding',
  'Custom Cutting', 'Premium Marble', 'Free Delivery', 'NFC Payments',
];

export const WHY_CARDS = [
  {
    id: 'quality',
    icon: '<circle cx="24" cy="24" r="19"/><path d="M15 24l6 6 12-13"/>',
    title: 'Premium Quality',
    desc: 'Every slab is hand-picked from world-class quarries. We inspect for grain consistency, colour depth and finish quality before anything reaches our showroom.',
  },
  {
    id: 'variety',
    icon: '<rect x="6" y="6" width="15" height="15" rx="1"/><rect x="27" y="6" width="15" height="15" rx="1"/><rect x="6" y="27" width="15" height="15" rx="1"/><rect x="27" y="27" width="15" height="15" rx="1"/>',
    title: '500+ Varieties',
    desc: 'From rustic Kota stone to exotic Italian marble we stock the widest range of natural stone in the region, something for every vision and budget.',
  },
  {
    id: 'price',
    icon: '<path d="M24 6l5 10 11 1.6-8 7.8 1.9 11L24 31l-9.9 5.4 1.9-11L8 17.6 19 16z"/>',
    title: 'Best Prices',
    desc: 'By sourcing directly from quarries we pass substantial savings to customers without ever compromising on quality or selection. Premium need not mean expensive.',
  },
  {
    id: 'delivery',
    icon: '<rect x="6" y="20" width="36" height="22" rx="2"/><path d="M14 20V14a10 10 0 0120 0v6"/>',
    title: 'Safe Delivery',
    desc: 'We handle careful packing and door delivery so your stone arrives in perfect condition. NFC payments accepted. Quick visits and bulk orders both welcome.',
  },
];

export const REVIEWS = [
  { stars: 5, text: "Exceptional quality and finish. We chose Carrara for our living room and it completely transformed the space. Verona's team was knowledgeable and patient throughout.", name: 'Priya Nair', role: 'Verified Customer' },
  { stars: 5, text: 'Best granite showroom in the city. The variety is outstanding and the pricing is very fair for the quality you receive. Highly recommend for any home renovation project.', name: 'Arjun Mehta', role: 'Verified Customer' },
  { stars: 5, text: "Sourced the Black Galaxy granite for our kitchen countertops here. Flawless finish, on-time delivery and the staff guided us perfectly. Couldn't be happier.", name: 'Divya Krishnan', role: 'Verified Customer \u00b7 8 Photos' },
  { stars: 5, text: "A truly premium experience from selection to installation. The showroom ambience itself reflects the quality they promise. We'll be back for the second floor.", name: 'Rahul Sharma', role: 'Verified Customer' },
  { stars: 5, text: "Wonderful collection spanning every budget. We found a stunning Tan Brown granite that our architect couldn't believe was priced so reasonably. Excellent service.", name: 'Meena Subramanian', role: 'Local Guide \u00b7 187 Reviews' },
  { stars: 5, text: 'Used Verona for our entire villa project \u2014 floors, countertops, bathroom walls. Every piece arrived perfect and the team was incredibly professional.', name: 'Thomas & Lena Paul', role: 'Verified Customers' },
];

export const ABOUT_VALUES = [
  { title: 'Quality First',   desc: 'Every slab hand-inspected from quarry to showroom. We accept nothing that falls short of exceptional.' },
  { title: 'Direct Sourcing', desc: 'Quarry-direct relationships mean fresher stock, better selection and prices that genuinely surprise.' },
  { title: 'Expert Guidance', desc: 'Our stone specialists bring decades of experience to help you make the perfect choice for your project.' },
];
