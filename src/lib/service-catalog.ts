export type Fee =
  | { kind: "fixed" | "starting"; amount: number }
  | { kind: "range" | "open-range"; low: number; high: number }
  | { kind: "custom" };

export type Unit = "Monthly" | "One-time" | "As quoted" | "Per campaign" |
  "Per creative" | "Per carousel" | "Per video" | "Per project";

export type Service = { id: string; name: string; unit: Unit; fee: Fee };
export type Category = { id: string; tab: string; title: string; services: Service[] };

export const categories: Category[] = [
  {
    id: "advertising", tab: "Advertising", title: "Advertising & Marketing",
    services: [
      { id: "meta-ads", name: "Meta Ads (Facebook & Instagram)", unit: "Monthly", fee: { kind: "fixed", amount: 25000 } },
      { id: "google-ads", name: "Google Ads", unit: "Monthly", fee: { kind: "fixed", amount: 35000 } },
      { id: "tiktok-ads", name: "TikTok Ads", unit: "Monthly", fee: { kind: "fixed", amount: 25000 } },
      { id: "social-media-management", name: "Social Media Management", unit: "Monthly", fee: { kind: "fixed", amount: 30000 } },
      { id: "influencer-marketing", name: "Influencer Marketing", unit: "Per campaign", fee: { kind: "fixed", amount: 15000 } },
      { id: "email-marketing", name: "Email Marketing", unit: "Monthly", fee: { kind: "fixed", amount: 15000 } },
    ],
  },
  {
    id: "website", tab: "Website", title: "Website & Online Presence",
    services: [
      { id: "website-design-development", name: "Website Design & Development", unit: "One-time", fee: { kind: "open-range", low: 50000, high: 150000 } },
      { id: "landing-page-microsite", name: "Landing Page / Microsite", unit: "One-time", fee: { kind: "range", low: 25000, high: 40000 } },
      { id: "seo-on-page-local", name: "SEO (on page & local)", unit: "Monthly", fee: { kind: "fixed", amount: 30000 } },
      { id: "google-business-profile", name: "Google Business Profile", unit: "One-time", fee: { kind: "fixed", amount: 10000 } },
      { id: "website-maintenance", name: "Website Maintenance", unit: "Monthly", fee: { kind: "fixed", amount: 10000 } },
      { id: "domain-hosting", name: "Domain & Hosting", unit: "As quoted", fee: { kind: "custom" } },
    ],
  },
  {
    id: "whatsapp", tab: "WhatsApp", title: "WhatsApp & Automation",
    services: [
      { id: "whatsapp-business-setup", name: "WhatsApp Business Setup", unit: "One-time", fee: { kind: "fixed", amount: 7500 } },
      { id: "whatsapp-automation-chatbot", name: "WhatsApp Automation & Chatbot", unit: "One-time", fee: { kind: "range", low: 30000, high: 60000 } },
      { id: "broadcast-campaigns", name: "Broadcast Campaigns", unit: "Per campaign", fee: { kind: "fixed", amount: 10000 } },
      { id: "crm-integration", name: "CRM Integration", unit: "One-time", fee: { kind: "range", low: 30000, high: 60000 } },
      { id: "automation-maintenance", name: "Automation Maintenance", unit: "Monthly", fee: { kind: "starting", amount: 7500 } },
    ],
  },
  {
    id: "creative", tab: "Creative", title: "Branding & Creative",
    services: [
      { id: "logo-brand-identity", name: "Logo & Brand Identity", unit: "One-time", fee: { kind: "range", low: 20000, high: 40000 } },
      { id: "graphic-design-posts-creatives-monthly-package", name: "Graphic Design (posts & creatives, monthly package)", unit: "Monthly", fee: { kind: "fixed", amount: 15000 } },
      { id: "static-social-media-creative", name: "Static Social Media Creative", unit: "Per creative", fee: { kind: "fixed", amount: 1500 } },
      { id: "premium-advertising-creative", name: "Premium Advertising Creative", unit: "Per creative", fee: { kind: "fixed", amount: 2500 } },
      { id: "carousel-design-up-to-5-slides", name: "Carousel Design (Up to 5 Slides)", unit: "Per carousel", fee: { kind: "fixed", amount: 3500 } },
      { id: "animated-social-media-creative", name: "Animated Social Media Creative", unit: "Per creative", fee: { kind: "fixed", amount: 3500 } },
      { id: "photography-videography-coordination", name: "Photography / Videography Coordination", unit: "Per project", fee: { kind: "fixed", amount: 15000 } },
      { id: "promotional-video-professional-reel-editing", name: "Promotional Video / Professional Reel Editing", unit: "Per video", fee: { kind: "fixed", amount: 5000 } },
      { id: "basic-reels", name: "Basic Reel Editing", unit: "Per video", fee: { kind: "fixed", amount: 3000 } },
      { id: "advanced-promotional-video", name: "Advanced Promotional Video", unit: "Per video", fee: { kind: "starting", amount: 8000 } },
      { id: "video-shooting-editing", name: "Video Shooting & Editing", unit: "Per video", fee: { kind: "starting", amount: 12000 } },
      { id: "professional-photography", name: "Professional Photography", unit: "As quoted", fee: { kind: "custom" } },
    ],
  },
  {
    id: "operations", tab: "Operations", title: "Business Operations & Tech",
    services: [
      { id: "online-booking-system", name: "Online Booking System", unit: "One-time", fee: { kind: "range", low: 35000, high: 75000 } },
      { id: "loyalty-program-design", name: "Loyalty Program Design", unit: "One-time", fee: { kind: "range", low: 25000, high: 50000 } },
      { id: "jazzcash-easypaisa-integration", name: "JazzCash / EasyPaisa Integration", unit: "One-time", fee: { kind: "range", low: 25000, high: 40000 } },
      { id: "monthly-performance-reporting-advanced", name: "Monthly Performance Reporting (advanced)", unit: "Monthly", fee: { kind: "fixed", amount: 5000 } },
    ],
  },
];

export const servicesById = new Map(
  categories.flatMap(category => category.services.map(service => [service.id, service] as const)),
);

export function isCountable(unit: Unit) {
  return unit.startsWith("Per ");
}

export function billingLabel(unit: Unit) {
  if (unit === "Monthly") return "/month";
  if (unit === "One-time") return "one time";
  if (unit === "As quoted") return "Custom scope";
  return "/" + unit.slice(4);
}

export function serviceDescription(unit: Unit) {
  if (unit === "Monthly") return "Monthly service";
  if (unit === "One-time") return "Project setup or delivery";
  if (unit === "As quoted") return "Priced to your requirements";
  return "Priced " + unit.toLowerCase();
}
