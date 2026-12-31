export const SITE_URL = "https://quickeradevelopments.com";

export const config = {
  brand: {
    name: { en: "QUICK ERA DEVELOPMENTS", ar: "كويك إيرا للتطوير العقاري" },
    short: { en: "QUICK ERA", ar: "كويك إيرا" },
    descriptor: "DEVELOPMENTS",
  },
  domain: SITE_URL,
  tagline: {
    en: "A New Era, Built on Experience.",
    ar: "عهد جديد، مبني على الخبرة.",
  },
  comingSoon: false, // set to false at launch
  englishEnabled: false, // set to true to reopen the English version
  eservicesEnabled: false, // set to true to restore E-Services links and page
  homeEnabled: false, // set to true to restore the home page; Our Story is the main page for now
  defaultLocale: "ar" as const,
  defaultCountry: "EG",
  defaultCurrency: "EGP",
  timezone: "Africa/Cairo",
  phone: "17988",
  phoneHref: "tel:17988",
  whatsapp: "+20 100 000 0000",
  whatsappHref: "https://wa.me/201000000000",
  email: "info@quickeradevelopments.com",
  address: {
    en: "New Cairo Office\nOffice 410, Southgate Building\n335 South Teseen Street\nNew Cairo, Cairo, Egypt",
    ar: "مكتب القاهرة الجديدة\nمكتب 410، مبنى ساوث جيت\nشارع التسعين الجنوبي، رقم 335\nالقاهرة الجديدة، القاهرة، مصر",
  },
  hours: {
    en: "Sunday–Thursday, [hours]",
    ar: "الأحد–الخميس، [ساعات العمل]",
  },
  group: {
    name: "KUWAIT ERA GROUP",
    url: "https://kuwaiteragroup.com",
  },
  offices: [
    {
      id: "new-cairo",
      name: { en: "New Cairo Office", ar: "مكتب القاهرة الجديدة" },
      address: {
        en: "Office 410, Southgate Building\n335 South Teseen Street\nNew Cairo, Cairo, Egypt",
        ar: "مكتب 410، مبنى ساوث جيت\nشارع التسعين الجنوبي، رقم 335\nالقاهرة الجديدة، القاهرة، مصر",
      },
      phone: "17988",
      email: "info@quickeradevelopments.com",
      mapUrl: "https://maps.app.goo.gl/5xetNX9Xzd1Yzq8RA",
      lat: 30.026455,
      lng: 31.479723,
    },
    {
      id: "october-gardens",
      name: { en: "October Gardens Office", ar: "مكتب حدائق أكتوبر" },
      address: {
        en: "Office AD7, Italian Square Mall\nItalian District Road\nOctober Gardens, Giza, Egypt",
        ar: "مكتب AD7، إيطاليان سكوير مول\nطريق الحي الإيطالي\nحدائق أكتوبر، الجيزة، مصر",
      },
      phone: "17988",
      email: "info@quickeradevelopments.com",
      mapUrl: "https://maps.app.goo.gl/R3aRJ8CXCprBLunAA",
      lat: 29.9130877,
      lng: 31.0648496,
    },
  ],
  contactLinks: [
    {
      id: "maps",
      label: { en: "Google Maps", ar: "خرائط جوجل" },
      short: { en: "Map", ar: "الموقع" },
      href: "https://maps.app.goo.gl/5xetNX9Xzd1Yzq8RA",
      icon: "pin",
      external: true,
    },
    {
      id: "email",
      label: { en: "Email", ar: "البريد الإلكتروني" },
      short: { en: "Email", ar: "البريد" },
      href: "mailto:info@quickeradevelopments.com",
      icon: "mail",
    },
    {
      id: "hotline",
      label: { en: "Hotline 17988", ar: "الخط الساخن 17988" },
      short: { en: "17988", ar: "17988" },
      href: "tel:17988",
      icon: "phone",
    },
  ],
  social: [
    { id: "facebook", label: "Facebook", href: "https://www.facebook.com/quickeradevelopments/" },
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/quickeradevelopments/" },
    { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@quickeradevelopments" },
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/quickeradevelopments/" },
    { id: "youtube", label: "YouTube", href: "https://www.youtube.com/@quickeradevelopments" },
  ],
  countries: [
    { code: "+20", iso: "EG", digits: 10 },
    { code: "+965", iso: "KW", digits: 8 },
    { code: "+966", iso: "SA", digits: 9 },
    { code: "+971", iso: "AE", digits: 9 },
    { code: "+974", iso: "QA", digits: 8 },
    { code: "+973", iso: "BH", digits: 8 },
    { code: "+968", iso: "OM", digits: 8 },
  ],
  // Set to false to switch the whole site to Arabic-Indic numerals.
  westernDigits: true,
  brochureHref: "/downloads/quick-era-brochure-placeholder.pdf",
  mediaKitHref: "/downloads/quick-era-media-kit-placeholder.pdf",
  floorPlanHref: "/downloads/floor-plan-placeholder.pdf",
};
