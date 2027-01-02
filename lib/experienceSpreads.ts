export const kuwaitEraSpread = {
  rightEyebrow: "خبرة في الإنشاءات. وقدرات في الخدمات الصناعية.",
  rightParagraphs: [
    "تأسست شركة KUWAIT ERA في دولة الكويت عام 1996، وتعمل في مجالات الإنشاءات والخدمات الصناعية والهندسة وتوريد المعدات والخدمات اللوجستية، مقدمةً خدماتها لقطاعات متعددة تشمل النفط والغاز، والبتروكيماويات، والبنية التحتية، والأعمال الكهروميكانيكية.",
    "وتتنوع أنشطة الشركة بين الأعمال المدنية وأعمال البنية التحتية، والإنشاءات الصناعية، وإدارة المشروعات والبرامج، وتوفير المعدات، والخدمات النفطية، والأعمال الكهروميكانيكية، إلى جانب تشغيل وصيانة المرافق والمنشآت.",
    "ومن خلال هذا التنوع، تمتلك الشركة خلفية تشغيلية وفنية تمتد عبر مختلف مراحل التنفيذ الفعلي للمشروعات، والمتطلبات الفنية المرتبطة ببيئات الإنشاءات والأنشطة الصناعية؛ بما يشمل أنظمة المباني، والمعدات والخدمات اللوجستية، والخدمات الفنية، ودعم وتشغيل المرافق.",
    "وباعتبارها إحدى الشركات ضمن منظومة الأعمال المرتبطة بمجموعة KUWAIT ERA GROUP، تسهم KUWAIT ERA بخبراتها في مجالي الإنشاءات والخدمات الصناعية في تشكيل الخلفية متعددة التخصصات للمجموعة، إلى جانب ما تضمه من قدرات في تنفيذ المشروعات، وأعمال المباني، والاستشارات الفنية والتعاقدية.",
  ],
  bottomHeading: "خبرة فنية وتشغيلية عبر مراحل التنفيذ",
  bottomLine: "من الإنشاءات والخدمات الصناعية إلى إدارة المشروعات وتشغيل المرافق.",
};

export const clientLogos = [
  { name: "Almeer", src: "/images/clients/almeer.png", width: 600, height: 471, box: [86.3, 12.0, 8.8, 6.9], mobileWidth: "60%" },
  { name: "IMCO", src: "/images/clients/imco.jpg", width: 447, height: 447, box: [72.5, 12.7, 8.2, 6.4], mobileWidth: "60%" },
  { name: "M.A. Kharafi", src: "/images/clients/makharafi.png", width: 229, height: 194, box: [58.1, 12.0, 8.5, 7.2], mobileWidth: "60%" },
  { name: "wood, a Sidara company", src: "/images/clients/woodgroup.svg", width: 353, height: 176, box: [78.8, 24.6, 8.5, 4.2], mobileWidth: "62%" },
  { name: "Joint Operations", src: "/images/clients/joint-operations.jpg", width: 200, height: 200, box: [63.0, 24.1, 12.4, 4.95], mobileWidth: "85%", fit: "cover" },
  { name: "UGCC", src: "/images/clients/ugcc.png", width: 600, height: 70, box: [25.7, 10.7, 17.1, 2.0], mobileWidth: "100%" },
  { name: "Ministry of Electricity & Water", src: "/images/clients/mew.png", width: 600, height: 600, box: [7.3, 8.4, 14.3, 6.6], mobileWidth: "90%", fit: "cover" },
  { name: "Kuwait Oil Company", src: "/images/clients/koc.png", width: 600, height: 742, box: [19.3, 17.7, 8.3, 10.3], mobileWidth: "60%" },
] as const;

export type ProjectCard = {
  id: string;
  src: string;
  width: number;
  height: number;
  title: string;
  titleSmall?: string;
  owner?: string;
  area: string;
  status: string;
  scope?: string;
  left: number;
  top: number;
};

export const projectCards: ProjectCard[] = [
  {
    id: "salah",
    src: "/images/group/salah-aljary.jpg",
    width: 1368,
    height: 946,
    title: "٣ مجمع سكني",
    owner: "صلاح خليفة الجري",
    area: "الفنطاس",
    status: "مكتمل",
    left: 84.4,
    top: 10.2,
  },
  {
    id: "abu-huraira",
    src: "/images/group/abu-huraira-mosque.jpg",
    width: 1112,
    height: 742,
    title: "جامع أبو هريرة",
    scope: "أعمال مدنية وهياكل معدنية للمرحلة الأولى من المشروع",
    area: "شرق",
    status: "مكتمل",
    left: 68.7,
    top: 10.2,
  },
  {
    id: "ahmadi",
    src: "/images/group/ahmadi-services.jpg",
    width: 517,
    height: 386,
    title: "مبنى مجموعة خدمات الأحمدي الجديد",
    owner: "شركة نفط الكويت (K.O.C)",
    area: "الأحمدي",
    status: "قيد الإنشاء",
    left: 53.1,
    top: 10.2,
  },
  {
    id: "mariam",
    src: "/images/group/mariam-tower.jpg",
    width: 1400,
    height: 1050,
    title: "برج مريم",
    owner: "مريم الكندري",
    area: "شرق",
    status: "قيد الإنشاء",
    left: 84.4,
    top: 22.6,
  },
  {
    id: "mosque",
    src: "/images/group/mosque.jpg",
    width: 756,
    height: 560,
    title: "جامع",
    scope: "أعمال إنشاء وصيانة",
    area: "شرق",
    status: "مكتمل",
    left: 68.7,
    top: 22.6,
  },
  {
    id: "one-sharq",
    src: "/images/group/one-sharq.jpg",
    width: 387,
    height: 516,
    title: "فندق ون شرق بوتيك",
    owner: "رياض جاسم البغلي",
    area: "شرق",
    status: "قيد الإنشاء",
    left: 53.3,
    top: 22.6,
  },
  {
    id: "chaker-1",
    src: "/images/group/chaker-complex-2.webp",
    width: 1069,
    height: 1200,
    title: "مجمع سكني",
    owner: "شاكر عبدالمجيد الكاظمي",
    area: "الجابرية",
    status: "قيد الإنشاء",
    left: 34.4,
    top: 10.2,
  },
  {
    id: "chaker-2",
    src: "/images/group/chaker-complex.jpg",
    width: 1104,
    height: 630,
    title: "مجمع سكني",
    owner: "شاكر عبدالمجيد الكاظمي",
    area: "الجابرية",
    status: "قيد الإنشاء",
    left: 18.7,
    top: 10.2,
  },
  {
    id: "knpc",
    src: "/images/group/knpc-station.jpg",
    width: 1200,
    height: 715,
    title: "محطة وقود شركة البترول الوطنية الكويتية KNPC",
    titleSmall: "(رقم ٦١)",
    scope: "أعمال مدنية وهياكل معدنية",
    area: "شرق",
    status: "مكتمل",
    left: 3.05,
    top: 10.2,
  },
  {
    id: "baker",
    src: "/images/group/baker-group.jpg",
    width: 1400,
    height: 933,
    title: "مجمع سكني",
    owner: "Baker Group",
    area: "حصة المبارك",
    status: "قيد الإنشاء",
    left: 34.4,
    top: 22.6,
  },
  {
    id: "faisal",
    src: "/images/group/faisal-alsarhan.jpg",
    width: 1276,
    height: 852,
    title: "مجمع سكني",
    owner: "فيصل السدحان",
    area: "حولي",
    status: "مكتمل",
    left: 18.7,
    top: 22.6,
  },
  {
    id: "jamal",
    src: "/images/group/jamal-dabbous.jpg",
    width: 1400,
    height: 933,
    title: "مجمع سكني",
    owner: "جمال الدبوس",
    area: "السالمية",
    status: "مكتمل",
    left: 3.3,
    top: 22.6,
  },
];

export const projectLatinNames = [
  "KUWAIT ERA GROUP",
  "KUWAIT ERA",
  "QUICK ERA DEVELOPMENTS",
  "K.O.C",
  "KOC",
  "KNPC",
  "PIC",
  "EQUATE",
  "Baker Group",
  "Best Crane",
];
