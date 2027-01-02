export const rootsContent = {
  ar: {
    title: ["جذورنا", "المؤسسية"],
    subhead: "خبرة تمتد عبر مجالات متعددة، ورؤية تستند إلى أساس من المعرفة والخبرة العملية.",
    paragraphs: [
      "تأتي QUICK ERA DEVELOPMENTS كعلامة مؤسسية مستقلة ضمن منظومة الأعمال الأوسع لمجموعة KUWAIT ERA GROUP، مستندةً في توجهها إلى خلفية مؤسسية راسخة، تشكلت عبر سنوات من العمل في مجالات المقاولات، والخدمات الصناعية، والأعمال الإنشائية، والتشطيبات، والاستشارات الهندسية وإدارة المشروعات والاستشارات التعاقدية.",
      "وتضم منظومة المجموعة كلاً من KUWAIT ERA، المعروفة سابقاً باسم Best Crane، وHOPES INTERNATIONAL، وCENTER CLAIMER. وتعمل كل شركة ضمن مجال تخصصها، مقدمةً خبرات وقدرات متنوعة تمتد من أعمال الإنشاءات والبنية التحتية والخدمات الصناعية، إلى أنظمة المباني والتنفيذ والتشطيبات والخدمات الفنية، وصولاً إلى تنسيق المشروعات وإدارة التكاليف والاستشارات التعاقدية والهندسية وإدارة المشروعات.",
      "وتتكامل هذه المجالات لتشكل رصيداً متنوعاً من الخبرات الفنية والتشغيلية، وتعكس اتساع نطاق الأنشطة التي تعمل من خلالها المجموعة، وتعدد الجوانب المرتبطة بتنفيذ المشروعات وإدارتها.",
      "وبينما تستند QUICK ERA إلى هذه الخلفية من الخبرة والمعرفة، فإنها تمضي في بناء مسارها الخاص في التطوير العقاري، برؤية مستقلة ونهج يستلهم الخبرة، ويستند إلى فهم السوق، ويضع التطوير الهادف والقيمة طويلة الأمد في صميم توجهاته.",
    ],
    imageAlt: "جذور شجرة داكنة متشابكة",
    logoAlt: "KUWAIT ERA GROUP",
    brandAlt: "كويك إيرا للتطوير العقاري",
  },
  en: {
    title: ["Our Institutional", "Roots"],
    subhead: "Experience spanning multiple fields, and a vision built on a foundation of knowledge and practical expertise.",
    paragraphs: [
      "QUICK ERA DEVELOPMENTS is an independent institutional brand within the wider business ecosystem of KUWAIT ERA GROUP, guided by a rooted institutional background shaped over years of work in contracting, industrial services, construction, finishing works, engineering consultancy, project management and contractual consultancy.",
      "The group ecosystem includes KUWAIT ERA, formerly known as Best Crane, HOPES INTERNATIONAL, and CENTER CLAIMER. Each company operates within its field of expertise, offering diverse experience and capabilities ranging from construction, infrastructure and industrial services to building systems, execution, finishing and technical services, through to project coordination, cost management, contractual and engineering consultancy, and project management.",
      "These fields complement one another to form a diverse reserve of technical and operational expertise, reflecting the breadth of the group's activities and the many aspects involved in delivering and managing projects.",
      "While QUICK ERA draws on this background of experience and knowledge, it is building its own path in real estate development with an independent vision and an approach inspired by experience, grounded in market understanding, and placing purposeful development and long-term value at the heart of its direction.",
    ],
    imageAlt: "A dense network of dark tree roots",
    logoAlt: "KUWAIT ERA GROUP",
    brandAlt: "Quick Era Developments",
  },
} as const;

export type GroupCompany = {
  id: string;
  name: string;
  industry: string;
  captionHeading: string;
  captionBody: string;
  logo: string;
  logoAlt: string;
  width: number;
  height: number;
  /** Experience page anchor for the company section. */
  href: string;
};

export const groupCompanies: GroupCompany[] = [
  {
    id: "kuwait-era",
    name: "KUWAIT ERA",
    industry: "Construction & Industrial Services",
    captionHeading: "خبرة فنية وتشغيلية عبر مراحل التنفيذ",
    captionBody: "من الإنشاءات والخدمات الصناعية إلى إدارة المشروعات وتشغيل المرافق.",
    logo: "/images/group/kuwait-era-new-logo.webp",
    logoAlt: "KUWAIT ERA",
    width: 720,
    height: 520,
    href: "/experience#kuwait-era",
  },
  {
    id: "hopes",
    name: "HOPES",
    industry: "Building & Finishing",
    captionHeading: "من الإنشاء إلى التسليم",
    captionBody: "خبرات متكاملة في تنفيذ المباني، والتشطيبات، وحماية المنشآت.",
    logo: "/images/group/hopes-international-cutout.webp",
    logoAlt: "HOPES",
    width: 640,
    height: 640,
    href: "/experience#hopes",
  },
  {
    id: "center-claimer",
    name: "CENTER CLAIMER",
    industry: "Contracts, Cost & Project Consultancy",
    captionHeading: "إدارة الأبعاد الفنية والتجارية والتعاقدية للمشروعات",
    captionBody: "استشارات متخصصة في العقود، والتكاليف، والمطالبات، وإدارة المشروعات.",
    logo: "/images/group/center-claimer-new-logo.webp",
    logoAlt: "CENTER CLAIMER",
    width: 639,
    height: 640,
    href: "/experience#center-claimer",
  },
];
