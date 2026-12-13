import { formatPrice, price } from "./estimate";
import { servicesById } from "./service-catalog";

export function catalogService(id: string) {
  const service = servicesById.get(id);
  if (!service) throw new Error(`Missing catalog service: ${id}`);
  return service;
}

function fee(id: string) {
  return formatPrice(price(catalogService(id).fee));
}

type ServicePage = {
  slug: string;
  catalogId: string;
  name: string;
  title: string;
  description: string;
  introduction: string;
  feeQuestion: string;
  scope: string;
  example: string;
  questions: {
    question: string;
    answer: string;
    source?: { label: string; url: string };
  }[];
  related: string[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "meta-ads",
    catalogId: "meta-ads",
    name: "Meta Ads",
    feeQuestion: "How much does Nova Sync charge for Facebook and Instagram ads?",
    title: "Meta Ads Agency in Pakistan",
    description: "Compare Facebook and Instagram ad management fees with your media budget. See how a WhatsApp enquiry can become a qualified lead.",
    introduction: "Nova Sync manages Facebook and Instagram ads for service businesses. Paid social suits businesses that can show people why they might want a service before they search for it.",
    scope: "The monthly fee covers Meta Ads management on Facebook and Instagram. Budget separately for ad spend, new creative and WhatsApp automation.",
    example: "A gym could advertise a trial session on Instagram. The first WhatsApp reply could ask which branch and class time suit the visitor, so staff can offer a specific session.",
    questions: [
      {
        question: "Can customers contact me on WhatsApp from an ad?",
        answer: "Yes. A Facebook or Instagram ad can open a WhatsApp conversation. The visitor still has to send a message.",
        source: { label: "WhatsApp guide to messaging ads", url: "https://business.whatsapp.com/products/ads-that-click-to-whatsapp" },
      },
      {
        question: "How should I measure a qualified lead?",
        answer: "Agree on a definition before launch. For a gym, count each person once if they can visit a branch and request an available class. Divide ad spend by qualified enquiries to calculate media cost per qualified lead. Track attended trials separately.",
      },
    ],
    related: ["whatsapp-automation", "google-ads"],
  },
  {
    slug: "google-ads",
    catalogId: "google-ads",
    name: "Google Ads",
    feeQuestion: "What does the Google Ads management fee cover?",
    title: "Google Ads Agency in Pakistan",
    description: "Check monthly Google Ads management fees and see when search ads make sense for a service business with a local audience.",
    introduction: "Nova Sync manages Google Ads for service businesses. Search campaigns suit businesses whose customers already know the service they need and are looking for a provider.",
    scope: "The agency fee covers Google Ads management. Allow a separate budget for clicks. Landing page design and advanced monthly reporting are separate services.",
    example: "A wedding venue could send people searching for a reception hall to a page showing guest capacity, location and an availability enquiry. Staff could record tour requests separately from general questions.",
    questions: [
      {
        question: "When should I choose search ads instead of paid social?",
        answer: "Choose search when buyers are actively looking for a specific service. Consider paid social when a demonstration or photo is more likely to introduce your offer.",
        source: { label: "Google’s guide to Search campaigns", url: "https://support.google.com/google-ads/answer/9510373?hl=en" },
      },
      {
        question: "How can I compare two pay per click campaigns?",
        answer: "Use the same booking definition and time period for both. Divide each campaign’s spend by the confirmed bookings attributed to it. Lower click costs alone tell you little about booking costs.",
      },
    ],
    related: ["web-design", "local-seo"],
  },
  {
    slug: "local-seo",
    catalogId: "seo-on-page-local",
    name: "Local SEO",
    feeQuestion: "How much does local SEO cost each month?",
    title: "Local SEO Services in Pakistan",
    description: "Compare monthly website SEO with Google Business Profile setup. Learn how local search and Maps help people find a nearby service.",
    introduction: "Nova Sync provides local SEO and on page SEO for service businesses. It suits clinics, restaurants and other providers whose customers choose where to visit or whom to call based on location.",
    scope: `Monthly SEO covers your website and local search presence. Google Business Profile setup is a separate one time service at ${fee("google-business-profile")}. Paid search ads are separate too.`,
    example: "A clinic could explain appointment options and directions on its website. Its Business Profile could show opening hours and a phone number so someone using Maps can call before travelling.",
    questions: [
      {
        question: "How do Google Maps and organic website results differ?",
        answer: "Maps helps people compare nearby businesses using listings, locations and directions. An organic website result takes visitors to a page where you can explain a service in detail.",
      },
      {
        question: "Can a business without a storefront qualify for a Business Profile?",
        answer: "Yes, if it meets Google’s eligibility rules and visits customers in person, like a mobile repair service. A business that operates entirely online is ineligible.",
        source: { label: "Google Business Profile eligibility rules", url: "https://support.google.com/business/answer/13763036?hl=en" },
      },
    ],
    related: ["google-ads", "web-design"],
  },
  {
    slug: "whatsapp-automation",
    catalogId: "whatsapp-automation-chatbot",
    name: "WhatsApp automation",
    feeQuestion: "How much does a WhatsApp chatbot cost?",
    title: "WhatsApp Automation in Pakistan",
    description: "See WhatsApp chatbot pricing, compare setup and CRM integration fees, and plan when your team should take over a booking conversation.",
    introduction: "Nova Sync builds WhatsApp automation and chatbots for teams that answer the same questions about services, hours or appointments throughout the day.",
    scope: `The project fee covers WhatsApp automation and chatbot setup. WhatsApp Business setup (${fee("whatsapp-business-setup")}), CRM integration (${fee("crm-integration")}), online booking systems and ongoing maintenance are separate services.`,
    example: "A salon chatbot could ask for the treatment, preferred day and time. A receptionist could check the diary and offer an alternative if the requested slot is taken.",
    questions: [
      {
        question: "How does an enquiry become a booking?",
        answer: "Collect the service and preferred time, check availability, then confirm the agreed slot with the customer. Keep the request open until a staff member or connected booking system confirms it.",
      },
      {
        question: "What requires human follow up?",
        answer: "Route unclear requests, special pricing, complaints and scheduling conflicts to a person. Give the team a way to see which conversations still need a reply.",
      },
    ],
    related: ["meta-ads", "web-design"],
  },
  {
    slug: "web-design",
    catalogId: "website-design-development",
    name: "Website design and development",
    feeQuestion: "How much does a business website cost?",
    title: "Website Development Company in Pakistan",
    description: "Compare the cost of a business website and a campaign landing page in PKR. Plan which pages, booking options and ongoing services you need.",
    introduction: "Nova Sync designs and develops websites for service businesses in Pakistan and abroad. A full website suits a business with several services that buyers need to compare before enquiring.",
    scope: `The project fee covers website design and development. Domain and hosting costs depend on your requirements. Website maintenance is ${fee("website-maintenance")} per month. Online booking is priced separately.`,
    example: "A coaching institute could give each course a page with entry requirements, timings and an enquiry link. A single admissions campaign could use a shorter page focused on one course.",
    questions: [
      {
        question: "When is a landing page enough?",
        answer: `Choose a landing page for one offer and one action, such as registering interest in a class. A landing page or microsite costs ${fee("landing-page-microsite")} as a one time project.`,
      },
      {
        question: "What should I send for a website quote?",
        answer: "List the services you want to explain, the pages you need and what visitors should do next. Mention whether you already have a domain, photos and copy, and whether bookings or payments need to connect to another system.",
      },
    ],
    related: ["local-seo", "whatsapp-automation"],
  },
];
