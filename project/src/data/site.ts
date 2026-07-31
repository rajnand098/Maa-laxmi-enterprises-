// Central business data for MAA LAXMI ENTERPRISES.
// Keeping this in one place makes it easy to wire up a CMS / admin dashboard later.

export const COMPANY = {
  name: 'MAA LAXMI ENTERPRISES',
  tagline: 'Wholesale Mobile Accessories Supplier',
  // Primary contact
  phone: '+91 9119826182',
  phoneRaw: '+919119826182',
  telUrl: 'tel:+919119826182',
  // Alternate contact
  phoneAlt: '+91 9873399763',
  phoneAltRaw: '+919873399763',
  telUrlAlt: 'tel:+919873399763',
  // WhatsApp (primary number)
  whatsapp: '919119826182',
  whatsappUrl: 'https://wa.me/919119826182',
  email: 'sales@maalaxmienterprises.in',
  address: {
    line1: 'Ground Floor,',
    line2: '5/34, Prasad Nagar,',
    line3: 'Karol Bagh,',
    line4: 'New Delhi,',
    line5: 'Delhi - 110005',
    full: 'Ground Floor, 5/34, Prasad Nagar, Karol Bagh, New Delhi, Delhi - 110005',
    footerBlock: 'Ground Floor, 5/34,\nPrasad Nagar,\nKarol Bagh,\nNew Delhi - 110005',
  },
  hours: {
    openDays: 'Tuesday - Sunday',
    openTime: '9:00 AM - 10:00 PM',
    closedDay: 'Monday',
    short: 'Tue-Sun : 9:00 AM - 10:00 PM',
  },
  mapsQuery: 'MAA LAXMI ENTERPRISES, Prasad Nagar, Karol Bagh, New Delhi 110005',
  googleReviewUrl:
    'https://www.google.com/maps/search/?api=1&query=MAA%20LAXMI%20ENTERPRISES%2C%20Prasad%20Nagar%2C%20Karol%20Bagh%2C%20New%20Delhi%20110005',
};

// Both phone numbers as a list for reuse in cards / footer.
export const PHONES = [
  { display: COMPANY.phone, tel: COMPANY.telUrl },
  { display: COMPANY.phoneAlt, tel: COMPANY.telUrlAlt },
];

export const WHATSAPP_CTA = (message: string) =>
  `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;

export type Category = {
  slug: string;
  name: string;
  blurb: string;
  // lucide-react icon name (resolved in component)
  icon: string;
  image: string;
  // wholesale product variants available under this category
  products: string[];
};

export const CATEGORIES: Category[] = [
  {
    slug: 'chargers',
    name: 'Chargers',
    blurb: 'Original fast chargers with multiple power outputs for smartphones, tablets and other electronic devices.',
    icon: 'Zap',
    image: '/categories/charger-product.jpg',
    products: ['18W Charger', '20W Charger', '25W Charger', '33W Charger', '45W Charger', '65W Charger', '100W Charger', 'Adapter', 'Fast Charger'],
  },
  {
    slug: 'data-cables',
    name: 'Data Cables',
    blurb: 'Durable charging and data-sync cables engineered for fast, stable power delivery across all device ports.',
    icon: 'Cable',
    image: '/categories/data-cables.jpg',
    products: ['Type C Cable', 'Lightning Cable', 'Micro USB Cable', 'PD Cable', 'Nylon Braided Cable', 'Fast Charging Cable'],
  },
  {
    slug: 'earbuds',
    name: 'Earbuds',
    blurb: 'Premium wireless earbuds with immersive sound quality, long battery backup and crystal-clear calling.',
    icon: 'Ear',
    image: '/categories/earbuds.jpg',
    products: ['Wireless Earbuds', 'ANC Earbuds', 'Gaming Earbuds', 'TWS Earbuds'],
  },
  {
    slug: 'neckbands',
    name: 'Neckbands',
    blurb: 'Lightweight Bluetooth neckband earphones offering secure fit, long playback and hands-free calling.',
    icon: 'Cable',
    image: '/categories/neckbands.jpg',
    products: ['Bluetooth Neckband', 'Gaming Neckband', 'Magnetic Neckband', 'Sports Neckband'],
  },
  {
    slug: 'earphones',
    name: 'Earphones',
    blurb: 'Wired in-ear earphones with balanced audio, in-line mic and tangle-free cables for everyday use.',
    icon: 'Headphones',
    image: '/categories/earphones.jpg',
    products: ['Wired Earphones', 'Type-C Earphones', '3.5mm Earphones', 'Hi-Fi Earphones'],
  },
  {
    slug: 'headphones',
    name: 'Headphones',
    blurb: 'Over-ear and on-ear headphones delivering rich, detailed sound with deep bass and lasting comfort.',
    icon: 'Headphones',
    image: '/categories/headphones.jpg',
    products: ['Over-Ear Headphones', 'On-Ear Headphones', 'Bluetooth Headphones', 'Gaming Headphones'],
  },
  {
    slug: 'phone-covers',
    name: 'Phone Covers',
    blurb: 'High-quality stylish mobile covers offering superior protection and elegant design for all smartphone models.',
    icon: 'Smartphone',
    image: '/categories/phone-covers.jpg',
    products: ['Silicone Cover', 'TPU Cover', 'Transparent Cover', 'Designer Cover', 'Flip Cover', 'Leather Cover'],
  },
  {
    slug: 'tempered-glass',
    name: 'Tempered Glass',
    blurb: 'Premium 9H tempered glass screen protectors with full coverage, smooth touch and scratch resistance.',
    icon: 'Shield',
    image: '/categories/tempered-glass.jpg',
    products: ['9H Tempered Glass', 'Full Screen Guard', 'Privacy Glass', 'Anti-Glare Glass', 'Edge-to-Edge Glass'],
  },
  {
    slug: 'power-banks',
    name: 'Power Banks',
    blurb: 'Fast-charging power banks with high-capacity cells, dual output and reliable backup for on-the-go use.',
    icon: 'BatteryCharging',
    image: '/categories/power-banks.jpg',
    products: ['10000mAh Power Bank', '20000mAh Power Bank', 'Fast Charge Power Bank', 'Wireless Power Bank', 'Slim Power Bank'],
  },
  {
    slug: 'bluetooth-speakers',
    name: 'Bluetooth Speakers',
    blurb: 'Portable Bluetooth speakers with powerful bass, long battery life and rugged, travel-friendly build.',
    icon: 'Speaker',
    image: '/categories/bluetooth-speakers.jpg',
    products: ['Portable Speaker', 'Mini Speaker', 'TWS Speaker', 'Party Speaker', 'Waterproof Speaker'],
  },
  {
    slug: 'smart-watches',
    name: 'Smart Watches',
    blurb: 'Modern smartwatches with Bluetooth calling, fitness tracking and a vivid always-on display.',
    icon: 'Watch',
    image: '/categories/smart-watches.jpg',
    products: ['Bluetooth Calling Watch', 'Fitness Watch', 'AMOLED Smart Watch', 'Kids Smart Watch'],
  },
  {
    slug: 'mobile-holders',
    name: 'Mobile Holders',
    blurb: 'Sturdy desktop and car mobile holders that keep devices secure, adjustable and easy to view.',
    icon: 'Smartphone',
    image: '/categories/holders.jpg',
    products: ['Desktop Stand', 'Car Holder', 'Ring Holder', 'Pop Holder', 'MagSafe Holder'],
  },
  {
    slug: 'car-accessories',
    name: 'Car Accessories',
    blurb: 'Reliable mobile car accessories including chargers, dashboard holders and mounts for safe in-car use.',
    icon: 'Car',
    image: '/categories/car-accessories.jpg',
    products: ['Car Charger', 'Dashboard Holder', 'Car Mount', 'Car Phone Stand', 'Car FM Transmitter'],
  },
  {
    slug: 'laptop-accessories',
    name: 'Laptop Accessories',
    blurb: 'Essential laptop accessories built for productivity, comfort and reliable everyday performance.',
    icon: 'Laptop',
    image: '/categories/laptop-accessories.jpg',
    products: ['Laptop Charger', 'Wireless Mouse', 'Keyboard', 'Cooling Pad', 'USB Hub'],
  },
  {
    slug: 'gaming-accessories',
    name: 'Gaming Accessories',
    blurb: 'Mobile gaming accessories engineered for precision control, cooling and an immersive play experience.',
    icon: 'Gamepad2',
    image: '/categories/gaming-accessories.jpg',
    products: ['Gaming Triggers', 'Cooling Fan', 'Gaming Controller', 'Gaming Finger Sleeves', 'Gaming Earbuds'],
  },
  {
    slug: 'camera-accessories',
    name: 'Camera Accessories',
    blurb: 'Mobile photography accessories for steady, sharp and creative shooting on the go.',
    icon: 'Camera',
    image: '/categories/camera-accessories.jpg',
    products: ['Tripod', 'Selfie Stick', 'Mobile Gimbal', 'Camera Lens Kit', 'Ring Light'],
  },
  {
    slug: 'travel-accessories',
    name: 'Travel Accessories',
    blurb: 'Travel-ready mobile accessories that keep devices charged, organised and ready on every journey.',
    icon: 'Plane',
    image: '/categories/travel-accessories.jpg',
    products: ['Universal Travel Adapter', 'Travel Organizer', 'Charging Kit', 'Travel Pouch', 'Multiport Charger'],
  },
];

export type FeaturedProduct = {
  id: string;
  name: string;
  category: string;
  moq: string; // minimum order quantity
  tag?: string;
  image: string;
};

export const FEATURED_PRODUCTS: FeaturedProduct[] = [
  {
    id: 'p1',
    name: 'TWS Pro Earbuds (OEM)',
    category: 'Earbuds',
    moq: '50 pcs',
    tag: 'Bestseller',
    image: '/categories/earbuds.jpg',
  },
  {
    id: 'p2',
    name: 'Fast Charger 33W Type-C',
    category: 'Chargers',
    moq: '100 pcs',
    tag: 'In Stock',
    image: '/categories/charger-product.jpg',
  },
  {
    id: 'p3',
    name: 'Braided Type-C Cable 1m',
    category: 'Data Cables',
    moq: '200 pcs',
    image: '/categories/data-cables.jpg',
  },
  {
    id: 'p4',
    name: '9H Tempered Glass (Universal)',
    category: 'Tempered Glass',
    moq: '500 pcs',
    tag: 'Bulk Deal',
    image: '/categories/tempered-glass.jpg',
  },
  {
    id: 'p5',
    name: 'Bluetooth Calling Smart Watch',
    category: 'Smart Watches',
    moq: '25 pcs',
    tag: 'New',
    image: '/categories/smart-watches.jpg',
  },
  {
    id: 'p6',
    name: 'Portable Bluetooth Speaker 5W',
    category: 'Bluetooth Speakers',
    moq: '30 pcs',
    image: '/categories/bluetooth-speakers.jpg',
  },
  {
    id: 'p7',
    name: 'Neckband Bluetooth Earphone',
    category: 'Neckbands',
    moq: '50 pcs',
    image: '/categories/neckbands.jpg',
  },
  {
    id: 'p8',
    name: 'Premium Back Cover (Model-wise)',
    category: 'Phone Covers',
    moq: '100 pcs',
    tag: 'Trending',
    image: '/categories/phone-covers.jpg',
  },
];

export const COUNTERS = [
  { value: 1000, suffix: '+', label: 'Products Available' },
  { value: 100, suffix: '+', label: 'Retail Partners' },
  { value: 10, suffix: '+', label: 'Popular Brands' },
  { value: 100, suffix: '%', label: 'Original Quality' },
];

export const WHY_CHOOSE_US = [
  {
    icon: 'Boxes',
    title: '1000+ Mobile Accessories',
    desc: 'A vast catalogue covering earbuds, chargers, cables, covers, tempered glass, smart watches and more — all in one place.',
  },
  {
    icon: 'Tags',
    title: 'Wholesale Prices',
    desc: 'Direct wholesale rates with tiered volume discounts. The more you order, the better your dealer margin gets.',
  },
  {
    icon: 'BadgeCheck',
    title: 'Original Quality Products',
    desc: 'Only genuine and original accessories sourced from authorised channels. No duplicates, no compromises.',
  },
  {
    icon: 'Store',
    title: 'Trusted by Retailers',
    desc: 'Hundreds of retailers across India source from us. Our consistency makes us a reliable long-term partner.',
  },
  {
    icon: 'PackageCheck',
    title: 'Bulk Orders Available',
    desc: 'From small shops to large chains, we fulfil bulk orders of any size with practical minimum order quantities.',
  },
  {
    icon: 'Truck',
    title: 'Fast Dispatch',
    desc: 'Confirmed orders are packed and dispatched within 24 hours so your shelves are never empty.',
  },
  {
    icon: 'Layers',
    title: 'Multiple Brands Available',
    desc: 'A wide range of leading brands under one roof — mix and match across brands in a single wholesale order.',
  },
  {
    icon: 'Headphones',
    title: 'Customer Support',
    desc: 'A dedicated point of contact for pricing, stock and queries — reachable on WhatsApp and phone, every business day.',
  },
];

export const BRANDS = [
  'Apple',
  'Samsung',
  'Vivo',
  'Oppo',
  'Realme',
  'Xiaomi',
  'OnePlus',
  'boAt',
  'JBL',
  'Noise',
  'Mivi',
  'Portronics',
];

export const TESTIMONIALS = [
  {
    name: 'Rahul Verma',
    role: 'Mobile Shop Owner, Lucknow',
    quote:
      'I have been sourcing from MAA LAXMI ENTERPRISES for over two years. Original products, fair wholesale rates and dispatch is always on time. My customers trust what I sell.',
    rating: 5,
  },
  {
    name: 'Sunita Sharma',
    role: 'Accessory Retailer, Jaipur',
    quote:
      'The team understands a dealer\'s needs. Minimum order quantities are practical and the GST invoices keep my accounting clean. Highly recommended for bulk buyers.',
    rating: 5,
  },
  {
    name: 'Imran Khan',
    role: 'Mobile Accessory Wholesaler, Patna',
    quote:
      'Best wholesale supplier I have dealt with in North India. The smart watch and earbuds range moves fast in my market. WhatsApp ordering makes reordering effortless.',
    rating: 5,
  },
  {
    name: 'Deepak Gupta',
    role: 'Retail Chain Partner, Delhi NCR',
    quote:
      'Consistent quality and consistent pricing. Their 24-hour dispatch promise is real — my three outlets are never out of stock on fast-moving items.',
    rating: 5,
  },
];

export const CUSTOMER_REVIEWS = [
  {
    name: 'Rahul Verma',
    rating: 5,
    text: 'I have been sourcing from MAA LAXMI ENTERPRISES for over two years. Original products, fair wholesale rates and dispatch is always on time. My customers trust what I sell.',
    date: '12 June 2025',
  },
  {
    name: 'Sunita Sharma',
    rating: 5,
    text: 'The team understands a dealer\'s needs. Minimum order quantities are practical and the GST invoices keep my accounting clean. Highly recommended for bulk buyers.',
    date: '28 May 2025',
  },
  {
    name: 'Imran Khan',
    rating: 5,
    text: 'Best wholesale supplier I have dealt with in North India. The smart watch and earbuds range moves fast in my market. WhatsApp ordering makes reordering effortless.',
    date: '15 May 2025',
  },
  {
    name: 'Deepak Gupta',
    rating: 5,
    text: 'Consistent quality and consistent pricing. Their 24-hour dispatch promise is real — my three outlets are never out of stock on fast-moving items.',
    date: '02 May 2025',
  },
  {
    name: 'Anjali Mehta',
    rating: 5,
    text: 'Very professional service. I ordered 200 tempered glass pieces and 100 covers — everything was packed neatly and delivered within 3 days to Surat.',
    date: '20 April 2025',
  },
  {
    name: 'Kamal Singh',
    rating: 5,
    text: 'Genuine products at genuine wholesale rates. I compared prices with three other Karol Bagh wholesalers and MAA LAXMI gave the best deal on chargers and cables.',
    date: '08 April 2025',
  },
];

export const ORDER_STEPS = [
  {
    step: '01',
    title: 'Share Your Requirement',
    desc: 'Message us on WhatsApp or call with the products and quantities you need. We confirm stock and pricing the same day.',
    icon: 'MessageCircle',
  },
  {
    step: '02',
    title: 'Receive Quotation',
    desc: 'We send a detailed wholesale quotation with tiered pricing, MOQ and delivery timeline — no hidden charges.',
    icon: 'FileText',
  },
  {
    step: '03',
    title: 'Confirm & Pay',
    desc: 'Approve the quote and pay via bank transfer / UPI. A GST invoice is generated for your order instantly.',
    icon: 'CreditCard',
  },
  {
    step: '04',
    title: 'Dispatch & Delivery',
    desc: 'Your order is packed and dispatched within 24 hours with tracking. Pan-India delivery in 2-5 days.',
    icon: 'Truck',
  },
];

export const FAQS = [
  {
    q: 'What is the minimum order quantity (MOQ)?',
    a: 'MOQ varies by product. Earbuds and neckbands typically start at 50 pieces, chargers and cables at 100 pieces, and tempered glass at 500 pieces. We share exact MOQs in your quotation.',
  },
  {
    q: 'Do you provide GST invoices?',
    a: 'Yes. Every order is supplied with a proper GST invoice so you can claim input tax credit. Our GSTIN is shared on the invoice and available on request.',
  },
  {
    q: 'Which areas do you supply to?',
    a: 'We supply to retail dealers and wholesalers across all of India. Orders are dispatched from Karol Bagh, Delhi and delivered pan-India within 2-5 working days.',
  },
  {
    q: 'How can I place a bulk order?',
    a: 'The fastest way is to message us on WhatsApp at +91 9119826182 with your product list and quantities. You can also call us during business hours. We confirm stock and send a quotation the same day.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept bank transfer (NEFT/IMPS), UPI and cheque for established dealers. Online payment and credit terms for repeat dealers are being added soon.',
  },
  {
    q: 'Are the products original and genuine?',
    a: 'Yes. We only supply original and genuine accessories sourced from authorised channels. We do not deal in duplicates or counterfeit products.',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Categories', href: '#categories' },
  { label: 'Products', href: '#/products' },
  { label: 'About', href: '#about' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

/* ----------------- Products page data ----------------- */

export type CatalogProduct = {
  id: string;
  name: string;
  brand: string;
  category: string;
  stock: 'In Stock' | 'Low Stock' | 'Out of Stock';
  moq: string;
  image: string;
  isNew?: boolean;
  isPopular?: boolean;
};

export const PRODUCT_CATEGORIES: { name: string; icon: string }[] = [
  { name: 'Chargers', icon: 'Zap' },
  { name: 'Data Cables', icon: 'Cable' },
  { name: 'Earbuds', icon: 'Ear' },
  { name: 'Neckbands', icon: 'Cable' },
  { name: 'Earphones', icon: 'Headphones' },
  { name: 'Headphones', icon: 'Headphones' },
  { name: 'Phone Covers', icon: 'Smartphone' },
  { name: 'Tempered Glass', icon: 'Shield' },
  { name: 'Power Banks', icon: 'BatteryCharging' },
  { name: 'Bluetooth Speakers', icon: 'Speaker' },
  { name: 'Smart Watches', icon: 'Watch' },
  { name: 'Mobile Holders', icon: 'Smartphone' },
  { name: 'Car Accessories', icon: 'Car' },
  { name: 'Laptop Accessories', icon: 'Laptop' },
  { name: 'Gaming Accessories', icon: 'Gamepad2' },
  { name: 'Camera Accessories', icon: 'Camera' },
  { name: 'Travel Accessories', icon: 'Plane' },
];

export const PRODUCT_CATALOG: CatalogProduct[] = [
  { id: 'c1', name: 'TWS Pro Earbuds', brand: 'boAt', category: 'Earbuds', stock: 'In Stock', moq: '50 pcs', image: '/categories/earbuds.jpg', isPopular: true },
  { id: 'c2', name: 'Airdopes Wireless Earbuds', brand: 'Noise', category: 'Earbuds', stock: 'In Stock', moq: '50 pcs', image: '/categories/earbuds.jpg', isNew: true },
  { id: 'c3', name: 'Bluetooth Neckband', brand: 'Boult', category: 'Neckbands', stock: 'In Stock', moq: '50 pcs', image: '/categories/neckbands.jpg', isPopular: true },
  { id: 'c4', name: 'Wired Earphones 3.5mm', brand: 'Realme', category: 'Earphones', stock: 'In Stock', moq: '100 pcs', image: '/categories/earphones.jpg' },
  { id: 'c5', name: 'Over-Ear Headphones', brand: 'JBL', category: 'Headphones', stock: 'Low Stock', moq: '25 pcs', image: '/categories/headphones.jpg' },
  { id: 'c6', name: 'Fast Charger 33W Type-C', brand: 'Oppo', category: 'Chargers', stock: 'In Stock', moq: '100 pcs', image: '/categories/charger-product.jpg', isPopular: true },
  { id: 'c7', name: 'Fast Charger 20W USB-C', brand: 'Samsung', category: 'Chargers', stock: 'In Stock', moq: '100 pcs', image: '/categories/charger-product.jpg' },
  { id: 'c8', name: 'Braided Type-C Cable 1m', brand: 'pTron', category: 'Data Cables', stock: 'In Stock', moq: '200 pcs', image: '/categories/data-cables.jpg', isNew: true },
  { id: 'c9', name: 'Lightning Cable 1m', brand: 'Portronics', category: 'Data Cables', stock: 'Low Stock', moq: '200 pcs', image: '/categories/data-cables.jpg' },
  { id: 'c10', name: 'Premium Back Cover', brand: 'Vivo', category: 'Phone Covers', stock: 'In Stock', moq: '100 pcs', image: '/categories/phone-covers.jpg', isPopular: true },
  { id: 'c11', name: '9H Tempered Glass', brand: 'Syska', category: 'Tempered Glass', stock: 'In Stock', moq: '500 pcs', image: '/categories/tempered-glass.jpg' },
  { id: 'c12', name: '20000mAh Power Bank', brand: 'Mivi', category: 'Power Banks', stock: 'In Stock', moq: '25 pcs', image: '/categories/power-banks.jpg', isNew: true },
  { id: 'c13', name: '10000mAh Power Bank', brand: 'Mivi', category: 'Power Banks', stock: 'Low Stock', moq: '25 pcs', image: '/categories/power-banks.jpg' },
  { id: 'c14', name: 'Bluetooth Calling Smart Watch', brand: 'Noise', category: 'Smart Watches', stock: 'In Stock', moq: '25 pcs', image: '/categories/smart-watches.jpg', isPopular: true },
  { id: 'c15', name: 'Fitness Smart Watch', brand: 'Realme', category: 'Smart Watches', stock: 'In Stock', moq: '25 pcs', image: '/categories/smart-watches.jpg', isNew: true },
  { id: 'c16', name: 'Portable Bluetooth Speaker 5W', brand: 'JBL', category: 'Bluetooth Speakers', stock: 'In Stock', moq: '30 pcs', image: '/categories/bluetooth-speakers.jpg' },
  { id: 'c17', name: 'Bluetooth Speaker 10W', brand: 'boAt', category: 'Bluetooth Speakers', stock: 'Out of Stock', moq: '30 pcs', image: '/categories/bluetooth-speakers.jpg' },
  { id: 'c18', name: 'Car Phone Holder', brand: 'Portronics', category: 'Mobile Holders', stock: 'In Stock', moq: '100 pcs', image: '/categories/holders.jpg' },
  { id: 'c19', name: 'Desk Phone Stand', brand: 'pTron', category: 'Mobile Holders', stock: 'In Stock', moq: '100 pcs', image: '/categories/holders.jpg', isNew: true },
  { id: 'c20', name: 'TWS Gaming Earbuds', brand: 'Boult', category: 'Earbuds', stock: 'Low Stock', moq: '50 pcs', image: '/categories/earbuds.jpg' },
];

export const PRODUCT_BRANDS = Array.from(new Set(PRODUCT_CATALOG.map((p) => p.brand))).sort();
export const PRODUCT_STOCK_OPTIONS = ['In Stock', 'Low Stock', 'Out of Stock'] as const;
export const PRODUCT_SORTS = ['Newest', 'Popular'] as const;
