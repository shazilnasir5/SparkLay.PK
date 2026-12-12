export const WHATSAPP_NUMBER = '923285544452';
export const WHATSAPP_DISPLAY = '0328-5544452';
export const WHATSAPP_DISPLAY_SPACED = '0328 5544452';
export const INSTAGRAM_HANDLE = '@sparklay_carwash';
export const INSTAGRAM_URL = 'https://www.instagram.com/sparklay_carwash';
export const FACEBOOK_URL = 'https://www.facebook.com/sparklay.pk';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const IMAGES = {
  heroFoamCar: '/src/assets/images/hero_foam_car_1797086597941.jpg',
  aboutDetailing: '/src/assets/images/about_detailing_luxury_1797086599627.jpg',
  processBackdrop: '/src/assets/images/process_dark_backdrop_1797086599650.jpg',
  galleryPaintGloss: '/src/assets/images/gallery_paint_gloss_1797086599626.jpg',
  galleryInteriorClean: '/src/assets/images/gallery_interior_clean_1797086599745.jpg',
  galleryEngineWheels: '/src/assets/images/gallery_engine_wheels_1797086600132.jpg',
} as const;

export type ServiceIconKey =
  | 'wash'
  | 'interior'
  | 'exterior'
  | 'paint'
  | 'polish'
  | 'engine'
  | 'wheels';

export interface ServiceItem {
  num: string;
  tag: string;
  title: string;
  shortDesc: string;
  description: string;
  icon: ServiceIconKey;
  image: string;
  whatsappText: string;
}

export const SERVICES: ServiceItem[] = [
  {
    num: '01',
    tag: 'WASH',
    title: 'At-Home Car Wash',
    shortDesc: 'Snow foam wash, rinse & tyre shine at your doorstep',
    description:
      'Thick pH-neutral snow foam pre-soak, gentle two-bucket hand wash, streak-free microfiber dry, and satin tyre dressing — performed right in your driveway.',
    icon: 'wash',
    image: IMAGES.heroFoamCar,
    whatsappText:
      'Assalam-o-Alaikum SparkLay.PK! I would like to get a quote for your 01 At-Home Car Wash service.',
  },
  {
    num: '02',
    tag: 'INTERIOR',
    title: 'Interior Deep Cleaning',
    shortDesc: 'Full cabin vacuum, leather care & dashboard sanitizing',
    description:
      'Deep crevice extraction, fabric & leather seat conditioning with Koch-Chemie protectants, dashboard and door panel restoration, and crystal-clear interior glass.',
    icon: 'interior',
    image: IMAGES.galleryInteriorClean,
    whatsappText:
      'Assalam-o-Alaikum SparkLay.PK! I would like to get a quote for your 02 Interior Deep Cleaning service.',
  },
  {
    num: '03',
    tag: 'EXTERIOR',
    title: 'Exterior Detailing & Snow Foam',
    shortDesc: 'Foam cannon decon, safe dirt lift & hydrophobic gloss',
    description:
      'High-density snow foam cannon wash, iron & tar decontamination, swirl-safe hand agitation, and hydrophobic sealant protection for deep mirror reflections.',
    icon: 'exterior',
    image: IMAGES.aboutDetailing,
    whatsappText:
      'Assalam-o-Alaikum SparkLay.PK! I would like to get a quote for your 03 Exterior Detailing & Snow Foam service.',
  },
  {
    num: '04',
    tag: 'PAINT',
    title: 'Paint Correction',
    shortDesc: 'Swirl & hologram removal with multi-stage clarity',
    description:
      'Precision machine cutting and finishing to eliminate swirl marks, buffer holograms, oxidation, and light clear-coat scratches for deep factory-plus clarity.',
    icon: 'paint',
    image: IMAGES.galleryPaintGloss,
    whatsappText:
      'Assalam-o-Alaikum SparkLay.PK! I would like to get a quote for your 04 Paint Correction service.',
  },
  {
    num: '05',
    tag: 'POLISH',
    title: 'Compound Polish',
    shortDesc: 'Machine polishing for deep wet-look mirror finish',
    description:
      'Dual-action machine compounding and high-gloss jeweling polish using German abrasives that restore depth, richness, and razor-sharp reflections.',
    icon: 'polish',
    image: IMAGES.processBackdrop,
    whatsappText:
      'Assalam-o-Alaikum SparkLay.PK! I would like to get a quote for your 05 Compound Polish service.',
  },
  {
    num: '06',
    tag: 'ENGINE',
    title: 'Engine Bay Detailing',
    shortDesc: 'Safe sensor-masked cleaning & OEM satin dressing',
    description:
      "Safe, protected engine cleaning — We don't just clean your engine bay — we protect it first. Critical electronics are masked before low-moisture degreasing and OEM satin dressing.",
    icon: 'engine',
    image: IMAGES.galleryEngineWheels,
    whatsappText:
      'Assalam-o-Alaikum SparkLay.PK! I would like to get a quote for your 06 Engine Bay Detailing service.',
  },
  {
    num: '07',
    tag: 'WHEELS',
    title: 'Wheel, Tyre & Rim Deep Cleaning',
    shortDesc: 'Brake dust removal, barrel scrub & matte tyre protection',
    description:
      'pH-balanced iron fallout treatment for alloy faces and inner barrels, brake caliper detailing, wheel arch flush, and sling-free UV tyre conditioning.',
    icon: 'wheels',
    image: IMAGES.galleryEngineWheels,
    whatsappText:
      'Assalam-o-Alaikum SparkLay.PK! I would like to get a quote for your 07 Wheel, Tyre & Rim Deep Cleaning service.',
  },
];

export const MARQUEE_PRIMARY = [
  'AT-HOME CAR WASH',
  'INTERIOR DEEP CLEANING',
  'KOCH-CHEMIE GERMANY',
  'PAINT CORRECTION',
  'COMPOUND POLISH',
  'ENGINE BAY DETAILING',
  'SNOW FOAM CANNON',
  'WHEEL & TYRE CARE',
];

export const MARQUEE_FOOTER = [
  'ISLAMABAD & RAWALPINDI',
  '100% AT-HOME SERVICE',
  'KOCH-CHEMIE PRODUCTS',
  'SAME-DAY SLOTS',
  'FREE INSPECTION',
  'MIRROR FINISH',
  'SWIRL-FREE WASH',
  '0328 5544452',
];

export interface ProcessStep {
  num: string;
  label: string;
  title: string;
  tagline: string;
  description: string;
  bullets: string[];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    label: 'STEP 01',
    title: 'BOOKING',
    tagline: 'The fastest way to get your car in our hands',
    description:
      'Message us your vehicle model, sector in Islamabad or Rawalpindi, and preferred time window. No complicated forms or upfront deposits required.',
    bullets: [
      'WhatsApp booking in under 2 minutes',
      'Same-day slots across twin cities',
      'Instant confirmation & crew dispatch ETA',
    ],
  },
  {
    num: '02',
    label: 'STEP 02',
    title: 'ARRIVAL & INSPECTION',
    tagline: 'Zero surprises — we check everything before we begin',
    description:
      'Our uniformed detailing crew arrives right at your driveway fully equipped with commercial pressure washers, water tanks, and lighting.',
    bullets: [
      'Team arrives directly at your home',
      'Paint, trim & cabin condition noted together',
      'Final package scope & completion time confirmed',
    ],
  },
  {
    num: '03',
    label: 'STEP 03',
    title: 'DETAILING IN PROGRESS',
    tagline: 'Expert hands. Premium products. Every single time.',
    description:
      'We execute every stage methodically using genuine Koch-Chemie Germany compounds, plush microfiber towels, and dedicated detailing brushes.',
    bullets: [
      'Authentic Koch-Chemie Germany products',
      'Dual-action polishers & pH-neutral snow foam',
      'Supervisor quality checked throughout',
    ],
  },
  {
    num: '04',
    label: 'STEP 04',
    title: 'DELIVERY & PAYMENT',
    tagline: 'Your car, gleaming — pay however suits you',
    description:
      'Walk around your freshly detailed vehicle with our lead technician under inspection lighting until every panel and seam meets our standard.',
    bullets: [
      'Cash or instant bank transfer on completion',
      'Zero hidden charges or surprise add-ons',
      'Dedicated WhatsApp aftercare & feedback check',
    ],
  },
];

export type VehicleSizeKey = 'hatchback' | 'sedan' | 'crossover' | 'suv';

export interface VehicleCategory {
  key: VehicleSizeKey;
  label: string;
  examples: string;
  durationBonus: string;
  sizeNote: string;
}

export const VEHICLE_CATEGORIES: VehicleCategory[] = [
  {
    key: 'hatchback',
    label: 'Hatchback',
    examples: 'Swift, Alto, Yaris Hatch, Vitz, Picanto',
    durationBonus: 'Fastest turnaround · Ideal for city daily drivers',
    sizeNote: 'Compact cabin & panel coverage',
  },
  {
    key: 'sedan',
    label: 'Sedan',
    examples: 'Civic, Corolla, Sonata N Line, BMW i7, City',
    durationBonus: 'Balanced full-body & trunk care',
    sizeNote: 'Full sedan glass, boot & leather focus',
  },
  {
    key: 'crossover',
    label: 'Crossover',
    examples: 'MG HS, Sportage, Tucson, Haval H6, HR-V',
    durationBonus: 'Includes lower cladding & wheel-arch protection',
    sizeNote: 'Extended roof, trim & SUV-style cabin prep',
  },
  {
    key: 'suv',
    label: 'SUV',
    examples: 'Fortuner, Prado, Land Cruiser, Range Rover',
    durationBonus: '2-technician crew · Full 7-seater & chassis care',
    sizeNote: 'Heavy-duty 3-row cabin, roof & large alloy focus',
  },
];

export interface PricingPackage {
  id: string;
  eyebrow: string;
  name: string;
  highlighted: boolean;
  badge?: string;
  durations: Record<VehicleSizeKey, string>;
  vehicleFocus: Record<VehicleSizeKey, string>;
  features: string[];
  ctaText: string;
}

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'essential-wash',
    eyebrow: 'MAINTENANCE CARE',
    name: 'Essential Wash',
    highlighted: false,
    durations: {
      hatchback: 'Est. 45 – 60 mins at your home',
      sedan: 'Est. 60 – 75 mins at your home',
      crossover: 'Est. 70 – 85 mins at your home',
      suv: 'Est. 85 – 100 mins at your home',
    },
    vehicleFocus: {
      hatchback: 'Precision foam wash & quick interior refresh for compact hatchbacks',
      sedan: 'Full sedan snow foam rinse, trunk vacuum & spotless glass',
      crossover: 'Includes black wheel-arch cladding clean & elevated roof wash',
      suv: 'High-reach roof foam wash, side-step degrease & 3-row quick vacuum',
    },
    features: [
      'Thick pH-neutral Koch-Chemie snow foam bath',
      'Two-bucket swirl-safe microfiber hand wash',
      'Alloy rim face, tyre scrub & satin dressing',
      'Full cabin vacuum & dashboard dust wipe',
      'Streak-free exterior & interior glass polish',
    ],
    ctaText: 'BOOK NOW',
  },
  {
    id: 'deep-detailing',
    eyebrow: 'COMPLETE RESTORATION',
    name: 'Deep Detailing',
    highlighted: true,
    badge: 'MOST POPULAR',
    durations: {
      hatchback: 'Est. 3.5 – 4.5 hours at your home',
      sedan: 'Est. 4 – 5 hours at your home',
      crossover: 'Est. 4.5 – 5.5 hours at your home',
      suv: 'Est. 5.5 – 6.5 hours at your home',
    },
    vehicleFocus: {
      hatchback: 'Complete inside-out reset for tight daily-driven hatchback cabins',
      sedan: 'Deep leather nourishment, AC vent steam & glossy sedan paint sealant',
      crossover: 'Full interior stain lift, plastic trim UV restoration & decon wash',
      suv: '3-row deep shampoo & leather care plus safe engine bay protection',
    },
    features: [
      'Everything in Essential Wash + iron/tar decon',
      'Deep carpet, seat fabric & headliner shampoo',
      'Leather seat deep clean & matte UV conditioning',
      'AC vents, console crevices & door jambs detailed',
      'Safe protected Engine Bay Detailing included',
      'Hydrophobic spray sealant (3-month protection)',
    ],
    ctaText: 'BOOK NOW',
  },
  {
    id: 'paint-correction',
    eyebrow: 'SHOWROOM GLOSS',
    name: 'Paint Correction & Polish',
    highlighted: false,
    durations: {
      hatchback: 'Est. 4.5 – 5.5 hours at your home',
      sedan: 'Est. 5 – 6.5 hours at your home',
      crossover: 'Est. 6 – 7 hours at your home',
      suv: 'Est. 7 – 8 hours at your home',
    },
    vehicleFocus: {
      hatchback: 'Swirl & spider-web removal tailored for soft Japanese clear coats',
      sedan: 'Multi-stage machine compounding for dark metallic & German sedans',
      crossover: 'High-clarity gloss restoration across large doors & piano-black pillars',
      suv: 'Heavy-cut & jewel finishing across expansive SUV body panels',
    },
    features: [
      'Clay bar decontamination & paint thickness check',
      'Multi-stage Koch-Chemie Heavy Cut & Micro Cut',
      '75–90% swirl, hologram & light scratch removal',
      'Piano-black B-pillar & headlight clarity polish',
      'High-gloss carnauba or synthetic paint protection',
    ],
    ctaText: 'BOOK NOW',
  },
];

export interface GallerySlide {
  id: string;
  num: string;
  vehicle: string;
  location: string;
  service: string;
  beforeSummary: string;
  afterSummary: string;
  image: string;
  highlightMetric: string;
}

export const GALLERY_SLIDES: GallerySlide[] = [
  {
    id: 'bmw-i7-f6',
    num: '01',
    vehicle: 'BMW i7 xDrive60',
    location: 'Sector F-6/3, Islamabad',
    service: 'Paint Correction & Koch-Chemie Polish',
    beforeSummary: 'Heavy wash-induced swirl marks & dull reflections across black sapphire paint',
    afterSummary: '90% defect removal with liquid mirror gloss and hydrophobic seal',
    image: IMAGES.aboutDetailing,
    highlightMetric: 'Koch-Chemie H9.02 + M3.02',
  },
  {
    id: 'range-rover-dha',
    num: '02',
    vehicle: 'Range Rover Vogue',
    location: 'DHA Phase 2, Islamabad',
    service: 'Exterior Decon & Hydrophobic Sealant',
    beforeSummary: 'Hard water mineral spots & road film buildup from motorway travel',
    afterSummary: 'Tight contact-angle water beading and crystal clear metallic flake pop',
    image: IMAGES.galleryPaintGloss,
    highlightMetric: '3-Month Hydrophobic Bead',
  },
  {
    id: 'mercedes-s-bahria',
    num: '03',
    vehicle: 'Mercedes-Benz S-Class',
    location: 'Bahria Town Phase 7, Rawalpindi',
    service: 'Interior Deep Cleaning & Leather Care',
    beforeSummary: 'Glossy body oils on steering leather, dust in perforations & scuffed sills',
    afterSummary: 'Factory-matte soft Napa leather finish and sanitized zero-streak cockpit',
    image: IMAGES.galleryInteriorClean,
    highlightMetric: 'Koch-Chemie Pol Star & Leather Star',
  },
  {
    id: 'sonata-nline-f10',
    num: '04',
    vehicle: 'Hyundai Sonata N Line',
    location: 'Sector F-10/4, Islamabad',
    service: 'Compound Polish & Swirl Removal',
    beforeSummary: 'Buffer trails and hazy clear coat from improper roadside buffing',
    afterSummary: 'Dual-action hologram elimination with deep wet-look clarity',
    image: IMAGES.processBackdrop,
    highlightMetric: 'Zero-Hologram DA Finish',
  },
  {
    id: 'audi-engine-chaklala',
    num: '05',
    vehicle: 'Audi Performance Coupe',
    location: 'Chaklala Scheme III, Rawalpindi',
    service: 'Engine Bay & Alloy Wheel Detailing',
    beforeSummary: 'Baked-on brake dust inside barrels and dusty oxidized engine plastics',
    afterSummary: 'Iron-decontaminated calipers, satin Michelin sidewalls & protected engine cover',
    image: IMAGES.galleryEngineWheels,
    highlightMetric: 'Sensor-Masked Motorplast Coat',
  },
  {
    id: 'mg-hs-e7',
    num: '06',
    vehicle: 'MG HS Trophy',
    location: 'Sector E-7, Islamabad',
    service: 'At-Home Snow Foam & Full Reset',
    beforeSummary: 'Monsoon mud splatter and dusty trim after Margalla Hills weekend drive',
    afterSummary: 'Thick snow foam decon, spotless trim restoration & showroom driveway delivery',
    image: IMAGES.heroFoamCar,
    highlightMetric: '90-Min Driveway Transformation',
  },
];

export interface ReviewItem {
  id: string;
  initials: string;
  name: string;
  area: string;
  car: string;
  servicePill: string;
  quote: string;
  rating: number;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    initials: 'ZH',
    name: 'Zainab & Hamza Tariq',
    area: 'Sector F-7, Islamabad',
    car: 'Hyundai Sonata N Line',
    servicePill: 'Deep Detailing & Polishing',
    quote:
      'Booked their detailing package with deep cleaning and polishing at our home, and honestly the team made it look brand new. Every corner of the leather seats and the exterior gloss exceeded expectations — already recommending SparkLay to all our friends and family.',
    rating: 5,
  },
  {
    id: 'rev-2',
    initials: 'FA',
    name: 'Fawad Ahmed Khan',
    area: 'DHA Phase 2, Islamabad',
    car: 'BMW i7',
    servicePill: 'Paint Correction',
    quote:
      'I never let local wash stations touch black paint. SparkLay came right to my porch with genuine Koch-Chemie bottles, masked all trims properly, and took out every swirl under their inspection light. Truly studio-grade work at home.',
    rating: 5,
  },
  {
    id: 'rev-3',
    initials: 'SM',
    name: 'Saad Mahmood',
    area: 'Bahria Town Phase 4, Rawalpindi',
    car: 'MG HS',
    servicePill: 'Engine Bay & Interior',
    quote:
      'What stood out most was how carefully they covered the alternator and fuse box before touching the engine bay. No harsh diesel smell, zero water streaks inside, and on-time arrival right at 10 AM.',
    rating: 5,
  },
  {
    id: 'rev-4',
    initials: 'AR',
    name: 'Adeel Raza',
    area: 'Chaklala Scheme III, Rawalpindi',
    car: 'Toyota Fortuner Legender',
    servicePill: 'At-Home Snow Foam',
    quote:
      'Super convenient for a busy week. Sent one WhatsApp message in the morning, they showed up with their full foam cannon setup and left my Fortuner spotless without me wasting two hours sitting at a service station.',
    rating: 5,
  },
];

export const SERVICE_AREAS = [
  'Sector F-6 / F-7 / F-8',
  'Sector F-10 / F-11 / E-7 / E-11',
  'Sector G-9 / G-10 / G-11 / G-13',
  'DHA Islamabad (Phase 1–5)',
  'Bahria Town Rawalpindi / Islamabad',
  'Gulberg Greens / Chak Shahzad',
  'Chaklala Scheme III / Saddar',
  'Bahria Enclave / Bani Gala',
  'Other Area in Islamabad / Rawalpindi',
];
