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
    slug: "quick-era-launches",
    category: "press",
    date: "2026-11-12",
    title: L("كويك إيرا للتطوير العقاري تعلن عن هويتها الجديدة", "Quick Era Developments unveils its new identity"),
    excerpt: L(
      "شركة تطوير عقاري مصرية جديدة تنطلق بخبرة تمتد لثلاثين عامًا من مجموعة كويت إيرا.",
      "A new Egyptian developer launches with three decades of experience from Kuwait Era Group behind it.",
    ),
    body: [
      L(
        "أعلنت كويك إيرا للتطوير العقاري، الشركة التابعة لمجموعة كويت إيرا، عن انطلاقتها الرسمية في السوق المصري بهوية جديدة ترتكز على الخبرة والتنفيذ طويل الأمد.",
        "Quick Era Developments, a subsidiary of Kuwait Era Group, has announced its official launch in the Egyptian market with a new identity built around experience and long-term delivery.",
      ),
      L(
        "تستند الشركة إلى ثلاثة عقود من العمل في الإنشاءات والخدمات الصناعية والاستشارات الهندسية، وتتطلع إلى تطوير وجهات متعددة الاستخدامات تجمع التجارة والإدارة والرعاية الطبية.",
        "The company draws on three decades of work in construction, industrial services and engineering consultancy, and will develop mixed-use destinations combining commerce, administration and medical care.",
      ),
      L("سيتم الإعلان عن تفاصيل المشاريع الأولى في المرحلة المقبلة.", "Details of the first projects will be announced in the coming period."),
    ],
    imageLabel: L("صورة صحفية – إعلان الهوية", "Press image – identity announcement"),
    image: "/images/brand/gate.jpg",
  },
  {
    slug: "golden-era-plaza-progress",
    category: "news",
    date: "2026-10-03",
    title: L("تقدّم أعمال التصميم في جولدن إيرا", "Design progress at Golden Era"),
    excerpt: L(
      "اكتمال المرحلة الأولى من التصميم المعماري لمشروع جولدن إيرا متعدد الاستخدامات.",
      "The first phase of architectural design is complete for the mixed-use Golden Era.",
    ),
    body: [
      L(
        "أكمل فريق التطوير المرحلة الأولى من التصميم المعماري لمشروع جولدن إيرا، بما يشمل توزيع الوحدات التجارية والإدارية والطبية ومسارات الحركة داخل المشروع.",
        "The development team has completed the first phase of architectural design for Golden Era, including the arrangement of commercial, administrative and medical units and internal circulation.",
      ),
      L(
        "وتجري حاليًا مراجعة المواد والتشطيبات تمهيدًا للانتقال إلى مرحلة التصميم التفصيلي.",
        "Materials and finishes are now under review ahead of the detailed design stage.",
      ),
    ],
    imageLabel: L("صورة – مرحلة التصميم", "Image – design stage"),
    image: "/images/experience/construction.jpg",
  },
  {
    slug: "era-plaza-event",
    category: "events",
    date: "2026-09-21",
    title: L("لقاء الملاك والمستثمرين في القاهرة", "Owner and investor briefing in Cairo"),
    excerpt: L(
      "جلسة تعريفية مغلقة حول فرص الوحدات التجارية والطبية في المشاريع القادمة.",
      "A closed briefing on commercial and medical unit opportunities across the upcoming projects.",
    ),
    body: [
      L(
        "استضافت كويك إيرا للتطوير العقاري جلسة تعريفية مغلقة في مدينة القاهرة بحضور عدد من المستثمرين والوسطاء، تم خلالها عرض رؤية الشركة ومخططات التطوير الأولى.",
        "Quick Era Developments hosted a closed briefing in Cairo with investors and brokers, presenting the company's vision and initial development plans.",
      ),
      L(
        "وتضمن اللقاء جولة على نماذج المواد والتصاميم المبدئية، مع جلسة أسئلة حول خطط التسليم والخدمات.",
        "The session included a walkthrough of material samples and preliminary designs, followed by a Q&A on delivery and service plans.",
      ),
    ],
    imageLabel: L("صورة – لقاء المستثمرين", "Image – investor briefing"),
    image: "/images/experience/planning.jpg",
  },
  {
    slug: "project-gallery-one",
    category: "gallery",
    date: "2026-08-15",
    title: L("من أرشيف التصميم: أولى الدراسات البصرية", "From the design archive: first visual studies"),
    excerpt: L(
      "مجموعة من الدراسات البصرية الأولية التي تُظهر اتجاه المشاريع المقبلة.",
      "A selection of early visual studies indicating the direction of the coming projects.",
    ),
    body: [
      L(
        "تُظهر الدراسات الأولية توجهًا معماريًا هادئًا يعتمد على الكتل الواضحة والمواد الطبيعية والواجهات المتدرجة، مع أولوية لسهولة الوصول والحركة.",
        "The early studies show a calm architectural direction based on clear volumes, natural materials and layered facades, with priority given to access and movement.",
      ),
      L("الصور المعروضة مبدئية وقد تتغير.", "Images shown are preliminary and subject to change."),
    ],
    imageLabel: L("صورة – دراسة بصرية", "Image – visual study"),
    image: "/images/textures/stone.jpg",
  },
  {
    slug: "twin-era-plaza-announcement",
    category: "news",
    date: "2026-09-02",
    title: L("توين إيرا بلازا: وجهة جديدة في حدائق أكتوبر", "Twin Era Plaza: a new destination in October Gardens"),
    excerpt: L(
      "الوجهة الثانية لكويك إيرا للتطوير العقاري في الجيزة، تجمع التجارة والإدارة والرعاية الطبية.",
      "Quick Era Developments' second destination in Giza brings commerce, administration and medical care together.",
    ),
    body: [
      L(
        "أعلنت كويك إيرا للتطوير العقاري عن توين إيرا بلازا، وجهتها الثانية في حدائق أكتوبر بالجيزة، والتي تجمع وحدات تجارية وإدارية وطبية ضمن بيئة متكاملة الخدمات.",
        "Quick Era Developments has announced Twin Era Plaza, its second destination in October Gardens, Giza, bringing commercial, administrative and medical units together within one serviced environment.",
      ),
      L(
        "ويأتي المشروع استكمالًا لمحفظة الشركة التي بدأت بجولدن إيرا في القاهرة الجديدة، ويعكس فهمًا لطبيعة الموقع والطلب المحلي واحتياجات المستخدمين.",
        "The project extends the company's portfolio, which began with Golden Era in New Cairo, and reflects an understanding of the location, local demand and the needs of its users.",
      ),
    ],
    imageLabel: L("صورة – توين إيرا بلازا", "Image – Twin Era Plaza"),
    image: "/images/brand/shadow.jpg",
  },
  {
    slug: "group-foundation",
    category: "press",
    date: "2026-08-28",
    title: L("خلفية متعددة التخصصات: مجموعة كويك إيرا", "A multidisciplinary foundation: Kuwait Era Group"),
    excerpt: L(
      "كيف تشكّل خبرات المجموعة في الإنشاءات والتشطيبات والاستشارات التعاقدية نهج كويك إيرا للتطوير العقاري.",
      "How the group's construction, finishing and contractual expertise shapes the Quick Era approach.",
    ),
    body: [
      L(
        "تجمع مجموعة كويك إيرا شركات متخصصة في الإنشاءات والخدمات الصناعية والمقاولات العامة وأعمال المباني والتشطيبات والاستشارات الهندسية والتعاقدية.",
        "Kuwait Era Group brings together specialist businesses across construction, industrial services, general contracting, building works and finishing, and engineering and contractual consultancy.",
      ),
      L(
        "وتمنح هذه الخلفية كويك إيرا للتطوير العقاري منظورًا متكاملًا يربط قرارات التطوير بالتنفيذ والتشغيل وإدارة العقود، بدلًا من النظر إلى كل مرحلة بمعزل عن غيرها.",
        "That background gives Quick Era Developments an integrated perspective linking development decisions to delivery, operations and contract management, rather than treating each stage in isolation.",
      ),
    ],
    imageLabel: L("صورة – خلفية المجموعة", "Image – group background"),
    image: "/images/experience/future.jpg",
  },
  {
    slug: "ahmadi-construction-update",
    category: "news",
    date: "2026-07-18",
    title: L("تقدم أعمال مبنى خدمات الأحمدي الجديد", "Construction progress at the Ahmadi Services building"),
    excerpt: L(
      "متابعة أعمال الهياكل والواجهات والأنظمة الكهروميكانيكية وفق برنامج الجودة والسلامة.",
      "Structural, facade and electromechanical works continue under the quality and safety programme.",
    ),
    body: [
      L(
        "تتواصل أعمال مبنى مجموعة خدمات الأحمدي الجديد، أحد مشروعات المجموعة، وفق البرنامج الزمني المحدد ومراحل التسليم المعتمدة.",
        "Work continues on the New Ahmadi Services Group Building, one of the group's projects, in line with the approved programme and delivery milestones.",
      ),
      L(
        "وتشمل الأعمال الجارية الهياكل والواجهات والأنظمة الكهروميكانيكية، مع متابعة دورية لمتطلبات الجودة والسلامة في الموقع.",
        "Current works cover structures, facades and electromechanical systems, with regular monitoring of quality and site safety requirements.",
      ),
    ],
    imageLabel: L("صورة – مبنى خدمات الأحمدي", "Image – Ahmadi Services building"),
    image: "/images/group/ahmadi-services.jpg",
  },
  {
    slug: "cityscape-egypt",
    category: "events",
    date: "2026-06-10",
    title: L("كويك إيرا في معرض سيتي سكيب مصر", "Quick Era at Cityscape Egypt"),
    excerpt: L(
      "لقاءات مع المستثمرين والوسطاء وعرض الرؤية والمشروعين الأولين.",
      "Meetings with investors and brokers, and a first look at the vision and two projects.",
    ),
    body: [
      L(
        "شاركت كويك إيرا للتطوير العقاري في معرض سيتي سكيب مصر، حيث عرضت رؤيتها في التطوير العقاري ومشروعيها الأولين: جولدن إيرا وتوين إيرا بلازا.",
        "Quick Era Developments took part in Cityscape Egypt, presenting its development vision and first two projects: Golden Era and Twin Era Plaza.",
      ),
      L(
        "وشهد الجناح لقاءات مع مستثمرين ووسطاء وممثلي شركات، إلى جانب عرض المواد والدراسات الأولية وجلسات نقاش حول احتياجات السوق.",
        "The stand hosted meetings with investors, brokers and company representatives, alongside material samples, early studies and discussions on market needs.",
      ),
    ],
    imageLabel: L("صورة – معرض سيتي سكيب", "Image – Cityscape Egypt"),
    image: "/images/experience/planning.jpg",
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
