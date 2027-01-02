import { L } from "./projects";


export type GroupCompany = {
  id: string;
  name: L;
  meta: L;
  tagline: L;
  description: L;
  logo?: string;
  monogram?: string;
  url?: string;
  image?: string;
};

export const groupCompanies: GroupCompany[] = [
  {
    id: "kuwait-era",
    name: L("كويت إيرا", "Kuwait Era"),
    meta: L("تأسست 1996 · عُرفت سابقًا باسم بست كرين", "Established 1996 · formerly Best Crane"),
    tagline: L("خبرة في الإنشاءات. وقدرات في الخدمات الصناعية.", "Construction expertise. Industrial capability."),
    description: L(
      "تأسست في الكويت عام 1996، وتعمل في الإنشاءات والخدمات الصناعية والهندسة وتوريد المعدات والخدمات اللوجستية لقطاعات النفط والغاز والبتروكيماويات والبنية التحتية. وتضم قائمة عملائها شركة نفط الكويت وشركة البترول الوطنية الكويتية وشركة صناعة الكيماويات البترولية وإيكويت وشركات العمليات المشتركة وعددًا من الوزارات والمكاتب الاستشارية.",
      "Established in Kuwait in 1996, Kuwait Era operates across construction, industrial services, engineering, equipment supply and logistics for oil and gas, petrochemicals, infrastructure and electromechanical works. Its documented clients include KOC, KNPC, PIC, EQUATE, joint operations, government ministries and consulting offices.",
    ),
    monogram: "KE",
    logo: "/images/group/kuwait-era.png",
    url: "https://kuwaitera.com",
    image: "/images/textures/stone.jpg",
  },
  {
    id: "hopes-international",
    name: L("هوبس إنترناشيونال", "Hopes International"),
    meta: L("تأسست 1999 · أعمال المباني والتشطيبات", "Established 1999 · building works and finishing"),
    tagline: L("جودة البناء تبدأ من التفاصيل.", "Building quality into every detail."),
    description: L(
      "تأسست في الكويت عام 1999، وتتخصص في المقاولات العامة وإنشاء المباني والتشطيبات والعزل المائي والخدمات الفنية، عبر مشروعات سكنية وتجارية وحكومية واستثمارية. ويشمل نطاقها التصميم والإشراف والأعمال الإنشائية والتركيبات والتشطيبات والفحوصات والتسليم.",
      "Established in Kuwait in 1999, Hopes International specialises in general contracting, building construction, finishing, waterproofing and technical building services across residential, commercial, government and investment projects. Its scope runs from design and supervision through structural, electrical, plumbing, insulation and finishing works to handover.",
    ),
    logo: "/images/clients/hopes.jpg",
    image: "/images/experience/future.jpg",
  },
  {
    id: "center-claimer",
    name: L("سنتر كليمر", "Center Claimer"),
    meta: L("استشارات تعاقدية وتكاليف ومطالبات", "Contractual, cost and claims consultancy"),
    tagline: L("وضوح في التعاقدات. وانضباط في إدارة تنفيذ المشروعات.", "Clarity in contracts. Control in project delivery."),
    description: L(
      "تتخصص في الاستشارات الهندسية والتعاقدية للمشروعات الإنشائية، بما يشمل العقود والتكاليف والمطالبات والتغييرات وتقييم التأخير ودعم النزاعات. وتمتد خبراتها إلى دعم العملاء أمام الإدارة العامة للخبراء بوزارة العدل الكويتية.",
      "Center Claimer specialises in engineering and contractual consultancy for construction projects, covering contracts, costs, claims, variations, delay assessment and dispute support. Its specialists also support clients before the Experts Department at Kuwait's Ministry of Justice.",
    ),
    logo: "/images/group/center-claimer-new-logo-light.webp",
    url: "https://centerclaimer.org",
    image: "/images/experience/planning.jpg",
  },
];

export const quickEraCompany: GroupCompany = {
  id: "quick-era-developments",
  name: L("كويك إيرا للتطوير العقاري", "Quick Era Developments"),
  meta: L("2026 · مصر", "2026 · Egypt"),
  tagline: L("عهد جديد، مبني على الخبرة.", "A new era, built on experience."),
  description: L(
    "ذراع التطوير العقاري للمجموعة، يبتكر وجهات متعددة الاستخدامات تجمع التجارة والإدارة والرعاية الطبية في مصر.",
    "The group's real estate development arm, creating mixed-use destinations that bring commerce, administration and medical care together in Egypt.",
  ),
  logo: "/images/brand/quick-era-logo-light.png",
  image: "/images/brand/roots.jpg",
};

export type GroupProject = {
  slug: string;
  name: L;
  location: L;
  client: L;
  status: "completed" | "ongoing";
  image: string;
};

export const groupProjects: GroupProject[] = [
  {
    slug: "salah-aljary",
    name: L("3 مجمع سكني — صلاح خليفة الجري", "3 Residential Complex — Salah Khalifa AlJary"),
    location: L("الفنطاس", "Fantas"),
    client: L("صلاح خليفة الجري", "Salah Khalifa AlJary"),
    status: "completed",
    image: "/images/group/salah-aljary.jpg",
  },
  {
    slug: "abu-huraira-mosque",
    name: L("جامع أبو هريرة", "Abu Huraira Mosque"),
    location: L("شرق", "East"),
    client: L("المرحلة الأولى — أعمال مدنية وهياكل معدنية", "Phase 1 — civil and steel works"),
    status: "completed",
    image: "/images/group/abu-huraira-mosque.jpg",
  },
  {
    slug: "mosque",
    name: L("جامع", "Mosque"),
    location: L("شرق", "East"),
    client: L("أعمال إنشاء وصيانة", "Construction and maintenance"),
    status: "completed",
    image: "/images/group/mosque.jpg",
  },
  {
    slug: "ahmadi-services",
    name: L("مبنى مجموعة خدمات الأحمدي الجديد", "New Ahmadi Services Group Building"),
    location: L("الأحمدي", "Ahmadi"),
    client: L("شركة نفط الكويت (KOC)", "Kuwait Oil Company (KOC)"),
    status: "ongoing",
    image: "/images/group/ahmadi-services.jpg",
  },
  {
    slug: "one-sharq",
    name: L("فندق ون شرق بوتيك", "One Sharq Boutique Hotel"),
    location: L("شرق", "East"),
    client: L("رياض جاسم البغلي", "Riad Jassim Al-Baghli"),
    status: "ongoing",
    image: "/images/group/one-sharq.jpg",
  },
  {
    slug: "mariam-tower",
    name: L("برج مريم", "Mariam Tower"),
    location: L("شرق", "East"),
    client: L("مريم الكندري", "Mariam Al-Kandari"),
    status: "ongoing",
    image: "/images/group/mariam-tower.jpg",
  },
  {
    slug: "knpc-station",
    name: L("محطة وقود KNPC رقم 61", "KNPC Petrol Station No. 61"),
    location: L("شرق", "East"),
    client: L("شركة البترول الوطنية الكويتية (KNPC)", "Kuwait National Petroleum Company (KNPC)"),
    status: "completed",
    image: "/images/group/knpc-station.jpg",
  },
  {
    slug: "chaker-complex",
    name: L("مجمع شاكر عبدالمجيد الكاظمي", "Chaker Abdulmajeed AlKazemi Complex"),
    location: L("الجابرية", "Jabriya"),
    client: L("شاكر عبدالمجيد الكاظمي", "Chaker Abdulmajeed AlKazemi"),
    status: "ongoing",
    image: "/images/group/chaker-complex.jpg",
  },
  {
    slug: "jamal-dabbous",
    name: L("مجمع جمال الدبوس", "Jamal Al Dabbous Complex"),
    location: L("السالمية", "Salmiya"),
    client: L("جمال الدبوس", "Jamal Al Dabbous"),
    status: "completed",
    image: "/images/group/jamal-dabbous.jpg",
  },
  {
    slug: "faisal-alsarhan",
    name: L("مجمع فيصل السدحان", "Faisal AlSarhan Complex"),
    location: L("حولي", "Hawally"),
    client: L("فيصل السدحان", "Faisal AlSarhan"),
    status: "completed",
    image: "/images/group/faisal-alsarhan.jpg",
  },
];

export const groupClients = [
  { name: "Kuwait Oil Company (KOC)", src: "/images/clients/koc.png" },
  { name: "Ministry of Electricity & Water (MEW)", src: "/images/clients/mew.png" },
  { name: "IMCO Engineering & Construction", src: "/images/clients/imco.jpg" },
  { name: "United Gulf Construction Co. (UGCC)", src: "/images/clients/ugcc.png" },
  { name: "Almeer / ATSCO", src: "/images/clients/almeer.png" },
  { name: "Wood Group", src: "/images/clients/woodgroup.svg" },
  { name: "M.A. Kharafi", src: "/images/clients/makharafi.png" },
  { name: "HEISCO", src: "/images/clients/heisco.webp" },
  { name: "Joint Operations (JO)", src: "/images/clients/joint-operations.jpg" },
  { name: "First Performance Co.", src: "/images/clients/first-performance.jpg" },
  { name: "NBTC", src: "/images/clients/nbtc.jpg" },
  { name: "Sinohydro", src: "/images/clients/sinohydro.jpg" },
  { name: "United Group Contracting", src: "/images/clients/united-group.webp" },
  { name: "BIG International Contracting", src: "/images/clients/big.svg" },
  { name: "Alhani General Trading & Contracting", src: "/images/clients/alhani.webp" },
  { name: "COPRi", src: "/images/clients/copri.png" },
];
