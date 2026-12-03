import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { ServiceCalculator } from "@/components/ServiceCalculator";
import "./calculator.css";

const title = "Service Pricing Calculator";
const description = "Build an itemized estimate in PKR for Nova Sync services and request a quote on WhatsApp.";
const images = ["/og-image-share.jpg"];

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/calculator", languages: { en: "/calculator" } },
  openGraph: { title, description, url: "/calculator", type: "website", siteName: "Nova Sync Services", images },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function CalculatorPage() {
  return (
    <div className="pb-[calc(6rem+env(safe-area-inset-bottom))] lg:pb-0">
      <Nav />
      <main className="calc relative mx-auto max-w-[1280px] px-4 pb-24 pt-[102px] lg:px-8 lg:pt-[115px]">
        <div className="mb-6 lg:mb-16">
          <p className="inline-flex items-center gap-2 rounded-full border border-outline-variant/30 bg-surface-container-low px-3 py-1.5 font-headline text-label-xs uppercase lg:px-4 lg:py-2">
            <span className="h-2 w-2 rounded-full bg-primary-fixed motion-safe:animate-pulse" />
            <span className="lg:hidden">Service Calculator</span>
            <span className="hidden lg:inline">Transparent Agency Pricing</span>
          </p>
          <h1 className="mt-4 font-headline text-[32px] font-extrabold leading-9 tracking-[-0.03em] lg:mt-6 lg:text-headline-lg">
            Build your <span className="text-primary-fixed">estimate</span>
          </h1>
          <p className="mt-2 max-w-[300px] text-body-sm text-on-surface-variant lg:mt-4 lg:max-w-none lg:text-body-lg">
            Select your services to see your estimated agency fees.
          </p>
        </div>
        <ServiceCalculator />
      </main>
      <Footer />
    </div>
  );
}
