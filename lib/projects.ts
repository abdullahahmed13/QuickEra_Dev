import type { Locale } from "./locale";

export type L = Record<Locale, string>;

export const L = (ar: string, en: string): L => ({ ar, en });

export const unitTypes = {
  en: "Commercial · Administrative · Medical",
  ar: "تجاري · إداري · طبي",
} as const;

export type Unit = {
  type: L;
  size: string;
  price: number | null;
  status: L;
};

export type PriceLocationKey = "front" | "plaza" | "side" | "back";

export const priceLocations: { key: PriceLocationKey; label: L }[] = [
  { key: "front", label: L("أمامي", "Front") },
  { key: "plaza", label: L("بلازا", "Plaza") },
  { key: "side", label: L("جانبي", "Side") },
  { key: "back", label: L("خلفي", "Back") },
];

export type FloorPrice = {
  floor: L;
  prices: Partial<Record<PriceLocationKey, number>>;
};

export type PaymentPlan = {
  years: number;
  downPaymentPercent: number;
};

export type ProjectPricing = {
  floors: FloorPrice[];
  paymentPlans: PaymentPlan[];
};

const paymentPlans: PaymentPlan[] = [
  { years: 8, downPaymentPercent: 5 },
  { years: 9, downPaymentPercent: 10 },
  { years: 10, downPaymentPercent: 15 },
  { years: 3, downPaymentPercent: 30 },
];

export type Project = {
  slug: string;
  name: L;
  location: L;
  tagline: L;
  description: L;
  heroLabel: L;
  hero: string;
  mapUrl: string;
  mapImage: string;
  lat: number;
  lng: number;
  facts: {
    plotArea: L;
    floors: L;
    units: L;
    delivery: L;
  };
  gallery: L[];
  galleryImages: string[];
  renderImages: string[];
  renderLabels: L[];
  floorPlans: { key: string; label: L; imageLabel: L; image: string }[];
  commercialUnits: Unit[];
  medicalUnits: Unit[];
  amenities: L[];
  advantages: L[];
  pricing: ProjectPricing;
  videoLabel: L;
  videoId: string;
};


const goldenLocation = L("القاهرة الجديدة، مصر", "New Cairo, Egypt");
const eraLocation = L("حدائق أكتوبر، الجيزة", "October Gardens, Giza");
const onRequest = L("السعر عند الطلب", "Price on request");
const available = L("متاح", "Available");
const limited = L("عدد محدود", "Limited");

export const projects: Project[] = [
  {
    slug: "golden-era-plaza",
    name: L("جولدن إيرا", "GOLDEN ERA"),
    location: goldenLocation,
    tagline: L(
      "وجهة متعددة الاستخدامات في القاهرة الجديدة تجمع التجارة والإدارة والرعاية الطبية ضمن بيئة مدروسة حول احتياجات مستخدميها.",
      "A mixed-use destination in New Cairo bringing commerce, administration and medical care together within an environment planned around its users.",
    ),
    description: L(
      "جولدن إيرا وجهة متعددة الاستخدامات في القاهرة الجديدة، صُممت حول الموقع والوظيفة واحتياجات السوق، وتجمع بين وحدات تجارية وإدارية وطبية ضمن نسيج واحد.",
      "Golden Era is a mixed-use destination in New Cairo, planned around location, functionality and market needs, bringing commercial, administrative and medical units together within one environment.",
    ),
    heroLabel: L("جولدن إيرا — القاهرة الجديدة", "Golden Era — New Cairo"),
    hero: "/images/experience/construction.jpg",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=29.9811578,31.4259924",
    mapImage: "/images/maps/golden-era.jpg",
    lat: 29.9811578,
    lng: 31.4259924,
    facts: {
      plotArea: L("XX,XXX م²", "XX,XXX m²"),
      floors: L("XX طابقًا", "XX floors"),
      units: L("XXX وحدة", "XXX units"),
      delivery: L("[الربع/السنة]", "[Q_ 20XX]"),
    },
    gallery: [
      L("المدخل الرئيسي", "Main entrance"),
      L("الواجهة التجارية", "Retail frontage"),
      L("الردهة الإدارية", "Office lobby"),
      L("الممر الطبي", "Medical corridor"),
      L("الساحة الخارجية", "Outdoor plaza"),
      L("منظر ليلي", "Evening view"),
    ],
    galleryImages: [
      "/images/brand/gate.jpg",
      "/images/experience/construction.jpg",
      "/images/textures/stone.jpg",
      "/images/textures/wall.jpg",
      "/images/brand/shadow.jpg",
      "/images/experience/planning.jpg",
    ],
    renderImages: [
      "/images/renders/golden-era/01.webp",
      "/images/renders/golden-era/02.webp",
      "/images/renders/golden-era/03.webp",
      "/images/renders/golden-era/04.webp",
      "/images/renders/golden-era/05.webp",
      "/images/renders/golden-era/06.webp",
      "/images/renders/golden-era/07.webp",
      "/images/renders/golden-era/08.webp",
      "/images/renders/golden-era/09.webp",
      "/images/renders/golden-era/10.webp",
      "/images/renders/golden-era/11.webp",
      "/images/renders/golden-era/12.webp",
      "/images/renders/golden-era/13.webp",
      "/images/renders/golden-era/14.webp",
      "/images/renders/golden-era/15.webp",
    ],
    renderLabels: [
      L("الواجهة — نهارًا", "Exterior — daylight"),
      L("المدخل الرئيسي", "Main approach"),
      L("المدخل — مساءً", "Entrance — evening"),
      L("واجهة الزاوية", "Corner facade"),
      L("الواجهة التجارية", "Retail frontage"),
      L("الممر الداخلي", "Interior arcade"),
      L("الصحن المركزي", "Central atrium"),
      L("الساحة الداخلية", "Courtyard"),
      L("الساحة الداخلية", "Interior plaza"),
      L("تفصيل الواجهة", "Facade detail"),
      L("منظر جوي", "Aerial view"),
      L("السياق الجوي", "Aerial context"),
      L("المدخل مساءً", "Evening approach"),
      L("منظر داخلي", "Interior view"),
      L("المدخل الرئيسي", "Main entrance"),
    ],
    floorPlans: [
      { key: "ground", label: L("الطابق الأرضي", "Ground floor"), imageLabel: L("مخطط الطابق الأرضي", "Ground floor plan"), image: "/images/plans/golden-era/ground.webp" },
      { key: "first", label: L("الطابق الأول", "First floor"), imageLabel: L("مخطط الطابق الأول", "First floor plan"), image: "/images/plans/golden-era/first.webp" },
      { key: "second", label: L("الطابق الثاني", "Second floor"), imageLabel: L("مخطط الطابق الثاني", "Second floor plan"), image: "/images/plans/golden-era/second.webp" },
      { key: "third", label: L("الطابق الثالث", "Third floor"), imageLabel: L("مخطط الطابق الثالث", "Third floor plan"), image: "/images/plans/golden-era/third.webp" },
      { key: "basement-1", label: L("بيزمنت 1", "Basement 1"), imageLabel: L("مخطط بيزمنت 1", "Basement 1 plan"), image: "/images/plans/golden-era/basement-1.webp" },
      { key: "basement-2", label: L("بيزمنت 2", "Basement 2"), imageLabel: L("مخطط بيزمنت 2", "Basement 2 plan"), image: "/images/plans/golden-era/basement-2.webp" },
      { key: "basement-3", label: L("بيزمنت 3", "Basement 3"), imageLabel: L("مخطط بيزمنت 3", "Basement 3 plan"), image: "/images/plans/golden-era/basement-3.webp" },
    ],
    commercialUnits: [
      { type: L("محل تجاري – واجهة", "Retail – Frontage"), size: "45–90", price: null, status: available },
      { type: L("محل تجاري – داخلي", "Retail – Inline"), size: "30–65", price: null, status: available },
      { type: L("مكتب إداري", "Administrative office"), size: "80–220", price: null, status: available },
      { type: L("جناح إداري", "Office suite"), size: "240–480", price: null, status: limited },
    ],
    medicalUnits: [
      { type: L("عيادة طبية", "Medical clinic"), size: "55–120", price: null, status: available },
      { type: L("مركز طبي", "Medical centre"), size: "180–360", price: null, status: limited },
      { type: L("وحدة مختبر", "Laboratory unit"), size: "70–110", price: null, status: available },
    ],
    amenities: [
      L("مواقف سيارات متعددة الطوابق", "Multi-level parking"),
      L("أمن ومراقبة على مدار الساعة", "24/7 security and monitoring"),
      L("مصاعد عالية السرعة", "High-speed lifts"),
      L("أنظمة تكييف مركزية", "Central HVAC systems"),
      L("اتصال بيانات عالي السرعة", "High-speed data connectivity"),
      L("مناطق استراحة مشتركة", "Shared lounge areas"),
      L("ساحات خارجية منسقة", "Landscaped outdoor areas"),
      L("إدارة مرافق احترافية", "Professional facility management"),
    ],
    advantages: [
      L("موقع حيوي ضمن منطقة نشطة تجاريًا", "A prime position within an active commercial district"),
      L("سهولة الوصول من الطرق الرئيسية", "Direct access from major roads"),
      L("قرب الخدمات والوجهات اليومية", "Close to everyday services and destinations"),
      L("واجهات تجارية عالية الظهور", "High-visibility retail frontage"),
      L("مرونة في تقسيم الوحدات وتجهيزها", "Flexible unit division and fit-out"),
    ],
    pricing: {
      floors: [
        {
          floor: L("بيزمنت 1", "Basement 1"),
          prices: { plaza: 145000, side: 120000, back: 130000 },
        },
        {
          floor: L("الطابق الأرضي", "Ground floor"),
          prices: { front: 190000, plaza: 195000, side: 170000, back: 180000 },
        },
        {
          floor: L("الطابق الأول", "First floor"),
          prices: { front: 150000, plaza: 160000, side: 140000, back: 130000 },
        },
        {
          floor: L("الطابق الثاني", "Second floor"),
          prices: { front: 140000, plaza: 150000, side: 120000, back: 145000 },
        },
      ],
      paymentPlans,
    },
    videoLabel: L("جولة تعريفية بالمشروع", "Project walkthrough film"),
    videoId: "UexE_B3sFWU",
  },
  {
    slug: "era-plaza",
    name: L("توين إيرا بلازا", "TWIN ERA PLAZA"),
    location: eraLocation,
    tagline: L(
      "وجهة توأم متعددة الاستخدامات في حدائق أكتوبر، تضع الخدمات اليومية والمساحات المهنية والطبية على مقربة من بعضها.",
      "A twin mixed-use destination in October Gardens, placing daily services, professional space and medical care within easy reach of one another.",
    ),
    description: L(
      "توين إيرا بلازا وجهة متعددة الاستخدامات في حدائق أكتوبر، ترتكز على سهولة الحركة وكفاءة المساحات، وتوفر وحدات تجارية وإدارية وطبية ضمن بيئة واحدة متكاملة الخدمات.",
      "Twin Era Plaza is a mixed-use destination in October Gardens centred on movement and efficient space, offering commercial, administrative and medical units within one serviced environment.",
    ),
    heroLabel: L("توين إيرا بلازا — حدائق أكتوبر", "Twin Era Plaza — October Gardens"),
    hero: "/images/group/mariam-tower.jpg",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=29.9206994,31.0560486",
    mapImage: "/images/maps/twin-era.png",
    lat: 29.9206994,
    lng: 31.0560486,
    facts: {
      plotArea: L("XX,XXX م²", "XX,XXX m²"),
      floors: L("XX طوابق", "XX floors"),
      units: L("XXX وحدة", "XXX units"),
      delivery: L("[الربع/السنة]", "[Q_ 20XX]"),
    },
    gallery: [
      L("الواجهة الرئيسية", "Principal facade"),
      L("المدخل التجاري", "Retail entrance"),
      L("المكاتب", "Office floor"),
      L("العيادات", "Clinics"),
      L("الممر الداخلي", "Internal arcade"),
      L("المنطقة الخارجية", "Outdoor area"),
    ],
    galleryImages: [
      "/images/group/mariam-tower.jpg",
      "/images/brand/shadow.jpg",
      "/images/textures/stone.jpg",
      "/images/textures/palm.jpg",
      "/images/experience/planning.jpg",
      "/images/brand/roots.jpg",
    ],
    renderImages: [
      "/images/renders/twin-era/01.webp",
      "/images/renders/twin-era/02.webp",
      "/images/renders/twin-era/03.webp",
      "/images/renders/twin-era/04.webp",
      "/images/renders/twin-era/05.webp",
      "/images/renders/twin-era/06.webp",
      "/images/renders/twin-era/07.webp",
      "/images/renders/twin-era/08.webp",
      "/images/renders/twin-era/09.webp",
      "/images/renders/twin-era/10.webp",
      "/images/renders/twin-era/11.webp",
      "/images/renders/twin-era/12.webp",
      "/images/renders/twin-era/13.webp",
      "/images/renders/twin-era/14.webp",
    ],
    renderLabels: [
      L("منظر جوي", "Aerial view"),
      L("الواجهة الرئيسية", "Main facade"),
      L("واجهة الزاوية", "Corner view"),
      L("تراس تجاري", "Retail terrace"),
      L("الواجهة عند الغروب", "Sunset facade"),
      L("الساحة الداخلية", "Courtyard"),
      L("الساحة — المستوى العلوي", "Courtyard — upper level"),
      L("الواجهة التجارية", "Retail frontage"),
      L("زاوية المدخل", "Entrance corner"),
      L("منظر من الشارع", "Street view"),
      L("الواجهة الرئيسية", "Main elevation"),
      L("الزاوية مساءً", "Evening corner"),
      L("الواجهة عند الغروب", "Sunset elevation"),
      L("الواجهة مساءً", "Evening facade"),
    ],
    floorPlans: [
      { key: "ground", label: L("الطابق الأرضي", "Ground floor"), imageLabel: L("مخطط الطابق الأرضي", "Ground floor plan"), image: "/images/plans/twin-era/ground.webp" },
      { key: "first", label: L("الطابق الأول", "First floor"), imageLabel: L("مخطط الطابق الأول", "First floor plan"), image: "/images/plans/twin-era/first.webp" },
      { key: "second", label: L("الطابق الثاني", "Second floor"), imageLabel: L("مخطط الطابق الثاني", "Second floor plan"), image: "/images/plans/twin-era/second.webp" },
      { key: "third", label: L("الطابق الثالث", "Third floor"), imageLabel: L("مخطط الطابق الثالث", "Third floor plan"), image: "/images/plans/twin-era/third.webp" },
      { key: "basement-1", label: L("بيزمنت 1", "Basement 1"), imageLabel: L("مخطط بيزمنت 1", "Basement 1 plan"), image: "/images/plans/twin-era/basement-1.webp" },
      { key: "basement-2", label: L("بيزمنت 2", "Basement 2"), imageLabel: L("مخطط بيزمنت 2", "Basement 2 plan"), image: "/images/plans/twin-era/basement-2.webp" },
    ],
    commercialUnits: [
      { type: L("محل تجاري", "Retail unit"), size: "35–75", price: null, status: available },
      { type: L("محل ركن", "Corner retail"), size: "60–110", price: null, status: limited },
      { type: L("مكتب إداري", "Administrative office"), size: "70–190", price: null, status: available },
      { type: L("مساحة مفتوحة", "Open-plan floor"), size: "220–420", price: null, status: available },
    ],
    medicalUnits: [
      { type: L("عيادة طبية", "Medical clinic"), size: "50–105", price: null, status: available },
      { type: L("مركز تشخيص", "Diagnostic centre"), size: "150–300", price: null, status: limited },
      { type: L("صيدلية", "Pharmacy unit"), size: "45–80", price: null, status: available },
    ],
    amenities: [
      L("مواقف سيارات تحت الأرض", "Underground parking"),
      L("أمن ومراقبة على مدار الساعة", "24/7 security and monitoring"),
      L("مصاعد وخدمات مشتركة", "Lifts and shared services"),
      L("تكييف مركزي", "Central air conditioning"),
      L("شبكة بيانات متكاملة", "Integrated data network"),
      L("مناطق انتظار مريحة", "Comfortable waiting areas"),
      L("مناظر طبيعية وممرات", "Landscaping and walkways"),
      L("إدارة مرافق احترافية", "Professional facility management"),
    ],
    advantages: [
      L("موقع سهل الوصول داخل القاهرة الكبرى", "An accessible location within Greater Cairo"),
      L("قرب المناطق السكنية والعاملة", "Close to residential and employment districts"),
      L("واجهات تجارية على شارع رئيسي", "Retail frontage on a main street"),
      L("توزيع داخلي مرن", "Flexible internal planning"),
      L("بيئة متكاملة للخدمات اليومية", "An integrated environment for daily services"),
    ],
    pricing: {
      floors: [
        {
          floor: L("الطابق الأرضي", "Ground floor"),
          prices: { front: 168000, plaza: 160000, side: 160000, back: 170000 },
        },
        {
          floor: L("الطابق الأول", "First floor"),
          prices: { front: 135000, side: 120000, back: 135000 },
        },
        {
          floor: L("الطابق الثاني", "Second floor"),
          prices: { front: 80000, side: 70000, back: 80000 },
        },
      ],
      paymentPlans,
    },
    videoLabel: L("جولة تعريفية بالمشروع", "Project walkthrough film"),
    videoId: "XeQyDHIoJJY",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function localized(value: L, locale: Locale) {
  return value[locale];
}
