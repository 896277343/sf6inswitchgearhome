export type SiteSettings = {
  brandName: string;
  legalName: string;
  domain: string;
  tagline: string;
  description: string;
  logoText: string;
  contact: {
    email: string;
    phone: string;
    address: string;
    hours: string;
  };
  socialLinks: string[];
  defaultLocale: string;
  publishedLocales: string[];
  customLocales?: Array<{ code: string; name: string; region: string; dir?: "ltr" | "rtl" }>;
  seo: {
    titleSuffix: string;
    defaultOgImage: string;
    brandGlossary: string[];
  };
  analytics: {
    ga4Id: string;
    googleAdsId: string;
    googleAdsConversionId: string;
    tawkToId: string;
  };
  inquiryEndpointUrl: string;
};

export const defaultSiteSettings: SiteSettings = {
  brandName: "SF6 in Switchgear",
  legalName: "SF6 in Switchgear",
  domain: (process.env.NEXT_PUBLIC_SITE_URL || "https://sf6inswitchgear.com").replace(/\/$/, ""),
  tagline: "Full Lifecycle SF6 Gas Handling & Monitoring Solutions",
  description:
    "Professional R&D and manufacturing factory focusing on SF6 gas full lifecycle management: leak detectors, gas analyzers, recovery carts, purification & regeneration systems.",
  logoText: "SF6 in Switchgear",
  contact: {
    email: "sales@sf6inswitchgear.com",
    phone: "+86 371 68988008",
    address: "300000+ square meters industrial park",
    hours: "Monday - Friday: 9:00 AM - 6:00 PM (GMT+8)",
  },
  socialLinks: [],
  defaultLocale: "en",
  publishedLocales: ["en"],
  seo: {
    titleSuffix: "SF6 in Switchgear",
    defaultOgImage: "/og-default.svg",
    brandGlossary: ["SF6", "GIS", "UHV", "IEC", "SF6 in Switchgear"],
  },
  analytics: {
    ga4Id: "",
    googleAdsId: "",
    googleAdsConversionId: "",
    tawkToId: "",
  },
  inquiryEndpointUrl: process.env.INQUIRY_ENDPOINT_URL || "",
};
