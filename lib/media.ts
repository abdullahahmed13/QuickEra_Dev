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
  inlineMedia?: ArticleMedia[];
};

export type ArticleMedia = {
  afterParagraph: number;
  src: string;
  alt?: Localized;
};

const articleList: Article[] = [
  {
    slug: "quick-era-launches-queen-era-and-golden-era",
    category: "news",
    date: "2026-12-18",
    title: L(
      "تصميمات أوروبية وأسعار تنافسية.. كويك ايرا للتطوير العقاري تطلق مشروعي «كوين ايرا وجولدن ايرا» بـ 6 أكتوبر والقاهرة الجديدة",
      "European designs and competitive prices: Quick Era Developments launches Queen Era and Golden Era projects in 6th of October and New Cairo",
    ),
    excerpt: L(
      "نظمت شركة «كويك ايرا» للتطوير العقاري حفلًا في القاهرة للإعلان عن إطلاق مشروعي «كوين ايرا بلازا» و«جولدن ايرا» في 6 أكتوبر والقاهرة الجديدة.",
      "Quick Era Developments held a ceremony in Cairo to announce the launch of Queen Era Plaza and Golden Era in 6th of October and New Cairo.",
    ),
    body: [
      L(
        "نظمت شركة «كويك ايرا» للتطوير العقاري حفل ضخم فى أحد الفنادق الشهيرة بالقاهرة، للإعلان عن إطلاق أحدث مشروعاتها التجارية الطبية داخل مصر، وهما مشروعي «كوين ايرا بلازا وجولدن ايرا» فى مدينة 6 أكتوبر والقاهرة الجديدة، وذلك ضمن خطتها الاستراتيجية لتعزيز تواجدها فى السوق العقاري المصري، حيث شهد الحفل تألق الفنانة اللبنانية هيفاء وهبي وسط حضور كبير من نجوم الفن وعملاء الشركة وأسرهم.",
        "Quick Era Developments held a grand ceremony at a renowned hotel in Cairo to announce its latest commercial and medical projects in Egypt — Queen Era Plaza and Golden Era in 6th of October and New Cairo — as part of its strategic plan to strengthen its presence in the Egyptian real estate market. Lebanese star Haifa Wehbe attended alongside a large gathering of celebrities, clients, and their families.",
      ),
      L(
        "وقال المهندس محمود حشيش، رئيس مجلس إدارة مجموعة شركات كويت ايرا، إن شركة «كويك ايرا» تمتلك محفظة أراضي واسعة وخبرة تمتد لـ 30 سنة فى دولة الكويت، واليوم نحتفل بعودة الاستثمار في مصر من خلال اطلاق مشروع «كوين ايرا مول» تجاري وطبي على مساحة 4000 متر بتصميم يضم دورًا أرضيًا و3 أدوار علوية فى الحي الإيطالي وبالقرب من محور النهر الأخضر والممشى السياحي في حدائق أكتوبر، ومشروع جولدن ايرا فى في الحي الثالث بالقاهرة الجديدة، الذي يعتبر من أهم الأحياء التي تتميز بالكثافة السكانية وهو ما يعزز النجاح الذي يمكن أن تحققه من خلال هذا المشروع، كما أن المشروع يتمتع بأنه من المشروعات التي تقع في وسط 71 ألف أسرة، ويقترب من الطرق الرئيسية، والأماكن الترفيهية مثل السيرك الإيطالي.",
        "Eng. Mahmoud Hashish, Chairman of Kuwait Era Group of Companies, said Quick Era owns a wide land portfolio and 30 years of experience in Kuwait. The company is celebrating its return to investing in Egypt with Queen Era Mall — a commercial and medical project on 4,000 sqm with a ground floor and three upper floors in the Italian District, near the Green River axis and the tourist promenade in October Gardens — alongside Golden Era in the Third District of New Cairo, one of the most densely populated districts, which strengthens the project's prospects; it sits among 71,000 families and is close to major roads and entertainment destinations such as the Italian Circus.",
      ),
      L(
        "وتقدم رجل الأعمال محمود حشيش بالشكر للرئيس عبدالفتاح السيسي على تسهيل إجراءات الاستثمار، مؤكدا أن عدد من الشركاء الكويتيين جاءوا للاستثمار فى مصر، وسيشترون أراضى لإنشاء مشروعات عقارية مميزة خلال الفترة القادمة، وأن شركة «كوين ايرا» ستحدث طفرة كبيرة في السوق العقاري المصري من خلال مشروعات بتصميمات أوربية وأسعار تنافسية.",
        "Businessman Mahmoud Hashish thanked President Abdel Fattah El-Sisi for facilitating investment procedures, noting that a number of Kuwaiti partners have come to invest in Egypt and will buy land to develop distinguished real estate projects in the coming period, and that Quick Era will create a major leap in the Egyptian real estate market through projects with European designs and competitive prices.",
      ),
      L(
        "من جانبه، أكد الشيخ عبدالله العنزي نائب رئيس مجلس إدارة شركة «كويك ايرا» للتطوير العقاري، أنهم يخوضون تجربة استثمارية جديدة داخل مصر لأنهم يؤمنون بأن السوق العقاري المصري سوق شاب وواعد، وأن الشركة فارس مجتهد ولكل مجتهد نصيب، ولديها من الخطط والإمكانات التي تؤهلها لتقديم بصمة مميزة على أرض الواقع، وتقدم بالشكر للحكومة على إتاحة تسهيلات لجذب المستثمرين الأجانب والعرب من مجلس التعاون الخليجي.",
        "For his part, Sheikh Abdullah Al-Anzi, Vice Chairman of Quick Era Developments, said the company is embarking on a new investment experience in Egypt, believing the Egyptian real estate market is young and promising. He described the company as a diligent competitor with plans and capabilities that qualify it to deliver a distinctive mark on the ground, and thanked the government for facilitating incentives to attract foreign and Gulf Cooperation Council investors.",
      ),
      L(
        "وكشف المهندس محمد حافظ، رئيس مجلس إدارة مكتب حافظ للإستشارات الهندسية، أن الموقع المميز لمشروعي «كوين ايرا وجولدن ايرا» ساعدهم بشكل كبير فى بناء فكرة معمارية فريدة، وأن شركة «كويك ايرا» تمتلك إمكانات كبيرة وستقدم منتج عالمي بتصميمات أوروبية لعملاءها.",
        "Eng. Mohamed Hafez, Chairman of Hafez Engineering Consultancy, said the distinguished location of Queen Era and Golden Era helped the firm build a unique architectural idea, and that Quick Era has substantial capabilities and will deliver a world-class product with European designs for its clients.",
      ),
      L(
        "جدير بالذكر أن شركة «كويك إيرا» للتطوير العقاري صاحبة خبرة تمتد لـ 30 سنة فى السوق وتمتلك محفظة أراضى واسعة، وتقوم بتنفيذ هذه المشروعات المميزة بالاعتماد على أفضل الاستشارات الهندسية ومكاتب التصميم وتقدم مع هذه المشروعات أفضل الأسعار التنافسية وتسهيلات التقسيط المرنة، وقدمت مشروعات سابقة فى التجمع الخامس مثل مول إيتاج ومول تراياد بيزنس بارك ومول في تراس.",
        "It is worth noting that Quick Era Developments has 30 years of market experience and a wide land portfolio. It is executing these projects through leading engineering consultancies and design offices, offering competitive prices and flexible instalment plans. Its previous projects in the Fifth Settlement include Itaj Mall, Triad Business Park Mall, and V Terrace Mall.",
      ),
    ],
    imageLabel: L("جانب من الحفل", "Attendees at the launch ceremony"),
    image: "/images/media/besraha-launch/00.webp",
    inlineMedia: [
      { afterParagraph: 0, src: "/images/media/besraha-launch/01.webp" },
      { afterParagraph: 0, src: "/images/media/besraha-launch/02.webp" },
      { afterParagraph: 1, src: "/images/media/besraha-launch/03.webp" },
      { afterParagraph: 2, src: "/images/media/besraha-launch/04.webp" },
      { afterParagraph: 2, src: "/images/media/besraha-launch/05.webp" },
      { afterParagraph: 2, src: "/images/media/besraha-launch/06.webp" },
      { afterParagraph: 3, src: "/images/media/besraha-launch/07.webp" },
      { afterParagraph: 3, src: "/images/media/besraha-launch/08.webp" },
      { afterParagraph: 4, src: "/images/media/besraha-launch/09.webp" },
      { afterParagraph: 4, src: "/images/media/besraha-launch/10.webp" },
      { afterParagraph: 4, src: "/images/media/besraha-launch/11.webp" },
      { afterParagraph: 5, src: "/images/media/besraha-launch/12.webp" },
      { afterParagraph: 5, src: "/images/media/besraha-launch/13.webp" },
      { afterParagraph: 5, src: "/images/media/besraha-launch/14.webp" },
      { afterParagraph: 5, src: "/images/media/besraha-launch/15.webp" },
      { afterParagraph: 5, src: "/images/media/besraha-launch/16.webp" },
      { afterParagraph: 5, src: "/images/media/besraha-launch/17.webp" },
      { afterParagraph: 5, src: "/images/media/besraha-launch/18.webp" },
      { afterParagraph: 5, src: "/images/media/besraha-launch/19.webp" },
      { afterParagraph: 5, src: "/images/media/besraha-launch/20.webp" },
      { afterParagraph: 5, src: "/images/media/besraha-launch/21.webp" },
      { afterParagraph: 5, src: "/images/media/besraha-launch/22.webp" },
      { afterParagraph: 5, src: "/images/media/besraha-launch/23.webp" },
    ],
  },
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
