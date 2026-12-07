import { L, type L as Localized } from "./projects";

export type Article = {
  slug: string;
  category: "news" | "press" | "events" | "gallery";
  date: string;
  title: Localized;
  excerpt: Localized;
  body: Localized[];
  imageLabel: Localized;
  image: string;
};

const articleList: Article[] = [
  {
    slug: "experience-and-background",
    category: "press",
    date: "2026-12-07",
    title: L(
      "كويك إيرا للتطوير العقاري تنطلق بخبرة أعمال مصرية كويتية تمتد لنحو 30 عامًا",
      "Quick Era Developments launches with nearly 30 years of Egyptian-Kuwaiti business experience",
    ),
    excerpt: L(
      "انطلاق الشركة بخبرة مصرية كويتية تمتد لنحو ثلاثين عامًا.",
      "The company launches with nearly three decades of Egyptian-Kuwaiti experience.",
    ),
    body: [
      L(
        "كويك إيرا للتطوير العقاري تنطلق بخبرة أعمال مصرية كويتية تمتد لنحو 30 عامًا.",
        "Quick Era Developments launches with nearly 30 years of Egyptian-Kuwaiti business experience.",
      ),
      L(
        "وتستند الشركة إلى خبرات متراكمة في مجالات الإنشاءات والخدمات الصناعية والاستشارات الهندسية والتعاقدية.",
        "The company draws on accumulated experience across construction, industrial services, and engineering and contractual consultancy.",
      ),
    ],
    imageLabel: L("صورة – الخبرة والخلفية المؤسسية", "Image – experience and institutional background"),
    image: "/images/brand/gate.jpg",
  },
  {
    slug: "projects-and-investments",
    category: "news",
    date: "2026-12-03",
    title: L(
      "كويك إيرا للتطوير العقاري تستعد لإطلاق مشروعين متعددي الاستخدامات بشرق وغرب القاهرة باستثمارات مستهدفة تبلغ 4 مليارات جنيه",
      "Quick Era prepares to launch two mixed-use projects in east and west Cairo with targeted investments of EGP 4 billion",
    ),
    excerpt: L(
      "مشروعان متعددان الاستخدامات في شرق وغرب القاهرة باستثمارات مستهدفة تبلغ 4 مليارات جنيه.",
      "Two mixed-use projects in east and west Cairo with targeted investments of EGP 4 billion.",
    ),
    body: [
      L(
        "تستعد كويك إيرا للتطوير العقاري لإطلاق مشروعين متعددي الاستخدامات بشرق وغرب القاهرة، باستثمارات مستهدفة تبلغ 4 مليارات جنيه.",
        "Quick Era Developments is preparing to launch two mixed-use projects in east and west Cairo, with targeted investments of EGP 4 billion.",
      ),
      L(
        "ويأتي ذلك في إطار خطة الشركة لبناء محفظة عقارية متعددة الاستخدامات في مصر.",
        "The move is part of the company's plan to build a mixed-use real estate portfolio in Egypt.",
      ),
    ],
    imageLabel: L("صورة – المشروعات والاستثمارات", "Image – projects and investments"),
    image: "/images/brand/shadow.jpg",
  },
  {
    slug: "official-launch",
    category: "events",
    date: "2026-11-28",
    title: L(
      "كويك إيرا للتطوير العقاري تحتفل بإطلاق أول مشروعاتها في مصر بحضور نخبة من رجال الأعمال والمستثمرين الكويتيين",
      "Quick Era celebrates the launch of its first projects in Egypt with Kuwaiti business leaders and investors",
    ),
    excerpt: L(
      "احتفال رسمي بإطلاق المشروعات الأولى بحضور رجال أعمال ومستثمرين كويتيين.",
      "An official celebration marking the first projects with Kuwaiti business leaders and investors.",
    ),
    body: [
      L(
        "احتفلت كويك إيرا للتطوير العقاري بإطلاق أول مشروعاتها في مصر بحضور نخبة من رجال الأعمال والمستثمرين الكويتيين.",
        "Quick Era Developments celebrated the launch of its first projects in Egypt with leading Kuwaiti business figures and investors.",
      ),
      L(
        "وشهد الاحتفال لقاءات مع الشركاء والمستثمرين، إلى جانب عرض رؤية الشركة ومشروعيها.",
        "The celebration included meetings with partners and investors, alongside a presentation of the company's vision and projects.",
      ),
    ],
    imageLabel: L("صورة – الإطلاق الرسمي", "Image – official launch"),
    image: "/images/experience/planning.jpg",
  },
  {
    slug: "golden-era-consultant",
    category: "press",
    date: "2026-11-24",
    title: L(
      "كويك إيرا للتطوير العقاري توقّع عقد الاستشاري الهندسي لمشروع جولدن إيرا بلازا بالقاهرة الجديدة",
      "Quick Era signs the engineering consultancy contract for Golden Era Plaza in New Cairo",
    ),
    excerpt: L(
      "توقيع عقد الاستشاري الهندسي لمشروع جولدن إيرا بلازا بالقاهرة الجديدة.",
      "Signing the engineering consultancy contract for Golden Era Plaza in New Cairo.",
    ),
    body: [
      L(
        "وقّعت كويك إيرا للتطوير العقاري عقد الاستشاري الهندسي لمشروع جولدن إيرا بلازا بالقاهرة الجديدة.",
        "Quick Era Developments signed the engineering consultancy contract for Golden Era Plaza in New Cairo.",
      ),
      L(
        "ويأتي التعاقد ضمن استعدادات الشركة لبدء مرحلة التنفيذ.",
        "The agreement is part of the company's preparations to begin delivery.",
      ),
    ],
    imageLabel: L("صورة – جولدن إيرا بلازا", "Image – Golden Era Plaza"),
    image: "/images/renders/golden-era/01.webp",
  },
  {
    slug: "twin-era-consultant",
    category: "press",
    date: "2026-11-20",
    title: L(
      "كويك إيرا للتطوير العقاري توقّع عقد الاستشاري الهندسي لمشروع توين إيرا بلازا بمدينة 6 أكتوبر",
      "Quick Era signs the engineering consultancy contract for Twin Era Plaza in 6th of October City",
    ),
    excerpt: L(
      "توقيع عقد الاستشاري الهندسي لمشروع توين إيرا بلازا بمدينة 6 أكتوبر.",
      "Signing the engineering consultancy contract for Twin Era Plaza in 6th of October City.",
    ),
    body: [
      L(
        "وقّعت كويك إيرا للتطوير العقاري عقد الاستشاري الهندسي لمشروع توين إيرا بلازا بمدينة 6 أكتوبر.",
        "Quick Era Developments signed the engineering consultancy contract for Twin Era Plaza in 6th of October City.",
      ),
      L(
        "ويأتي التعاقد ضمن استعدادات الشركة لبدء مرحلة التنفيذ.",
        "The agreement is part of the company's preparations to begin delivery.",
      ),
    ],
    imageLabel: L("صورة – توين إيرا بلازا", "Image – Twin Era Plaza"),
    image: "/images/renders/twin-era/01.webp",
  },
  {
    slug: "management-and-operations",
    category: "news",
    date: "2026-11-16",
    title: L(
      "كويك إيرا للتطوير العقاري تعزز منظومة الإدارة والتشغيل بمشروعاتها عبر التعاقد مع EGY MAP وشركة HEALTH CARE المتخصصة في إدارة وتشغيل المنشآت الطبية",
      "Quick Era strengthens project management and operations through EGY MAP and Health Care agreements",
    ),
    excerpt: L(
      "شراكات مع EGY MAP وHEALTH CARE لتطوير الإدارة والتشغيل والمنشآت الطبية.",
      "Partnerships with EGY MAP and Health Care for operations and medical facilities.",
    ),
    body: [
      L(
        "عززت كويك إيرا للتطوير العقاري منظومة الإدارة والتشغيل بمشروعاتها عبر التعاقد مع EGY MAP وشركة HEALTH CARE المتخصصة في إدارة وتشغيل المنشآت الطبية.",
        "Quick Era Developments strengthened its project management and operations through agreements with EGY MAP and Health Care, a specialist in managing and operating medical facilities.",
      ),
      L(
        "وتغطي الشراكة إدارة وتشغيل المنشآت الطبية والخدمات المساندة داخل المشروعات.",
        "The partnership covers the management and operation of medical facilities and supporting services within the projects.",
      ),
    ],
    imageLabel: L("صورة – الإدارة والتشغيل", "Image – management and operations"),
    image: "/images/group/ahmadi-services.jpg",
  },
  {
    slug: "brand-partnerships",
    category: "news",
    date: "2026-11-10",
    title: L(
      "كويك إيرا للتطوير العقاري تتعاقد مع 4 علامات تجارية كبرى لدعم مشروعيها بشرق وغرب القاهرة",
      "Quick Era signs four major brands to support its projects in east and west Cairo",
    ),
    excerpt: L(
      "أربع علامات تجارية كبرى تدعم مشروعي الشركة في شرق وغرب القاهرة.",
      "Four major brands support the company's projects in east and west Cairo.",
    ),
    body: [
      L(
        "تعاقدت كويك إيرا للتطوير العقاري مع 4 علامات تجارية كبرى لدعم مشروعيها بشرق وغرب القاهرة.",
        "Quick Era Developments signed four major brands to support its projects in east and west Cairo.",
      ),
      L(
        "وتدعم هذه العلامات التجربة التجارية والخدمية داخل المشروعين.",
        "These brands support the retail and service experience within both projects.",
      ),
    ],
    imageLabel: L("صورة – الشراكات والعلامات التجارية", "Image – partnerships and brands"),
    image: "/images/brand/roots.jpg",
  },
]

export const articles = [...articleList].sort((a, b) => b.date.localeCompare(a.date));

export const articleCategories = ["news", "press", "events", "gallery"] as const;

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
