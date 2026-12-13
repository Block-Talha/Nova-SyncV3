type QuoteEvent = "calculator_start" | "whatsapp_quote_click";

export function trackQuoteEvent(name: QuoteEvent) {
  const analytics = window as Window & { gtag?: (command: "event", event: QuoteEvent) => void };
  analytics.gtag?.("event", name);
}
