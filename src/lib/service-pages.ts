import { formatPrice, price } from "./estimate.ts";
import { servicesById } from "./service-catalog.ts";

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
  heading: string;
  description: string;
  introduction: string;
  feeQuestion: string;
  scope: string;
  exampleTitle: string;
  example: string;
  comparison?: [label: string, detail: string][];
  checklist: string[];
  nextStep: { href: string; label: string };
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
    title: "Meta Ads Management for Facebook and Instagram",
    heading: "Facebook and Instagram ad management",
    description: "See what Meta Ads management covers, budget separately for ad spend and follow a sample enquiry from an Instagram ad to a booked trial.",
    introduction: "Nova Sync manages Facebook and Instagram ads for businesses that sell products or offer services. If you can show a product, a trial class, a venue or a property in a photo or video, an ad can give potential customers a reason to start a conversation.",
    scope: "The monthly fee covers Meta Ads management on Facebook and Instagram. Budget separately for ad spend, new creative and WhatsApp automation.",
    exampleTitle: "How does a gym trial become a booking?",
    example: "Someone taps an Instagram ad and opens WhatsApp. Count an enquiry when they send a message. If they can attend an available class at the advertised branch, mark them as qualified. Count repeat messages from that person once. Record the trial as booked when they accept a slot, then record whether they attend.",
    checklist: [
      "Choose one trial offer and list available sessions.",
      "Decide who replies and what makes an enquiry a good fit.",
      "Agree on how to record confirmed trials and attendance.",
    ],
    nextStep: { href: "/services/whatsapp-automation", label: "Plan the WhatsApp follow-up" },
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
    title: "Google Ads Management for Lead Generation",
    heading: "Google Ads management for lead generation",
    description: "Compare management fees with click costs. See how search terms, landing pages and call follow-up can help you measure qualified enquiries.",
    introduction: "Google Search ads reach people who are already looking for a service. The monthly management fee pays for campaign management. Your separate media budget pays for clicks, whether or not the visitor books.",
    scope: "The agency fee covers Google Ads management. Allow a separate budget for clicks. Landing page design and advanced monthly reporting are separate services.",
    exampleTitle: "Which venue searches suggest a booking?",
    example: "Someone searching “wedding table ideas” may only want inspiration. A search for “book a wedding venue for 150 guests” suggests a specific need. Show guest capacity, available dates or a way to check them, and a clear tour request on the landing page. Ask staff to follow up by phone and record the confirmed tour and any eventual venue booking separately.",
    checklist: [
      "Choose the searches that match what you can sell.",
      "List booking requirements and what the landing page must answer.",
      "Agree on how to match calls to confirmed bookings.",
    ],
    nextStep: { href: "/pricings#booking-cost", label: "Calculate the cost per confirmed booking" },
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
    title: "Local SEO and Google Business Profile Setup",
    heading: "Local SEO and Google Business Profile services",
    description: "Compare one-time profile setup with ongoing local SEO. Learn how to check whether search visits lead to calls and appointment requests.",
    introduction: "Google Business Profile setup is a one-time service for eligible businesses. Monthly local SEO covers ongoing work on your website and local search presence. Choose either service or ask for both in your proposal.",
    scope: "The monthly fee covers on-page and local SEO. Business Profile setup, website development and paid search management are separate.",
    exampleTitle: "Did the search lead to an appointment?",
    example: "A visitor finds a clinic on Maps, requests directions and calls to ask about opening hours. These are two interactions. Count an appointment only when the reception team confirms a slot. Compare those counts over the same period without collecting medical information.",
    comparison: [
      ["Google Business Profile setup", `${fee("google-business-profile")}. One-time setup for eligible businesses that meet customers in person during stated hours. Check the name, hours and contact details.`],
      ["On-page and local SEO", `${fee("seo-on-page-local")} per month. Ongoing website work. Agree which service pages need attention and how to compare search visits with appointment requests.`],
    ],
    checklist: [
      "Confirm you meet customers in person at your premises or theirs.",
      "Check who owns the listing and who can update the website.",
      "List services, appointment options and accurate opening hours.",
    ],
    nextStep: { href: "/services/web-design", label: "Plan your service and appointment pages" },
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
    title: "WhatsApp Automation for Appointments",
    heading: "WhatsApp automation and chatbots for bookings",
    description: "Explore a booking conversation, see when a team member should step in and separate chatbot setup from CRM, maintenance and messaging costs.",
    introduction: "A WhatsApp chatbot can gather a service request and preferred time before a person checks availability. A slot is confirmed only when your team or a connected booking system reserves it and tells the customer.",
    scope: "The project fee covers chatbot and automation setup. Business setup, CRM integration, maintenance and a connected booking system are separate. Ask your provider about messaging fees.",
    exampleTitle: "When should a salon receptionist step in?",
    example: "A customer asks, “Can I book a haircut on Friday 12 March at 3 pm?” The bot replies, “I’ll pass that request to reception.” A receptionist checks the diary and offers 4 pm. The customer agrees. Reception reserves the slot and replies, “Your haircut is confirmed for Friday 12 March at 4 pm.”",
    comparison: [
      ["Separate setup fees", `WhatsApp Business setup costs ${fee("whatsapp-business-setup")}. CRM integration costs ${fee("crm-integration")}. An online booking system costs ${fee("online-booking-system")}.`],
      ["Recurring costs", `Automation maintenance is ${fee("automation-maintenance")} per month. Provider messaging charges depend on your account and usage.`],
    ],
    checklist: [
      "List the services and times customers can request.",
      "Decide when to hand the chat to a person and who confirms slots.",
      "Check whether you need a CRM connection, reminders or a booking system.",
    ],
    nextStep: { href: "/services/meta-ads", label: "See how an ad can start a WhatsApp conversation" },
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
    title: "Website Design and Landing Pages",
    heading: "Websites and landing pages for your business",
    description: "Choose a landing page or a full website. Compare development costs, booking features, hosting and maintenance before requesting a quote.",
    introduction: "Choose a landing page when one offer leads to one action. Choose a full website when visitors need to compare services, explore options or find different ways to book.",
    scope: `The project fee covers website design and development. Domain and hosting costs depend on your requirements. Website maintenance is ${fee("website-maintenance")} per month. Online booking is priced separately.`,
    exampleTitle: "One course or a full catalogue?",
    example: "For one new course, an admissions page can answer the main questions and collect interest. When applicants need to compare several programmes before applying, give each course a page and link them from a catalogue.",
    comparison: [
      ["One course", `${fee("landing-page-microsite")}. Show the next intake, entry requirements, fee and one application link on a landing page.`],
      ["Course catalogue", `${fee("website-design-development")}. Let visitors compare courses by subject, schedule and prerequisites before moving to a dedicated course page.`],
    ],
    checklist: [
      "List required pages, photos, copy and brand assets.",
      "Confirm that you own the domain, hosting and administrator accounts.",
      "Agree on editable files, maintenance and any booking or payment connections.",
    ],
    nextStep: { href: "/services/google-ads", label: "Plan the journey from a search ad to an application" },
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
    related: ["local-seo", "whatsapp-automation", "google-ads"],
  },
];
