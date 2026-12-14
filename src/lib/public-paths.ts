import { servicePages } from "./service-pages";

// Only these public routes may be reported to analytics.
export const publicPaths = [
  "/",
  "/pricings",
  "/faqs",
  "/privacy-policy",
  ...servicePages.map(({ slug }) => `/services/${slug}`),
];
