"use client";

import { trackQuoteEvent } from "@/lib/analytics";
import { QuotePrivacyNotice } from "@/components/PrivacyNotice";
import { businessWhatsApp } from "@/lib/site-content";

export function ServiceQuote({ name }: { name: string }) {
  const url = new URL(businessWhatsApp);
  url.searchParams.set("text", `Hi Nova Sync! Could I get a quote for ${name}?`);

  return (
    <>
      <a
        href={url.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackQuoteEvent("whatsapp_quote_click")}
        className="mt-6 block rounded-lg bg-primary-fixed px-4 py-4 text-center font-headline font-bold text-on-primary-fixed hover:bg-primary-fixed-dim"
      >
        Request a quote on WhatsApp
      </a>
      <QuotePrivacyNotice />
    </>
  );
}
