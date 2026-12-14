import { businessEmail } from "@/lib/site-content";

export function PrivacyLink() {
  return (
    <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-primary-fixed">
      Privacy policy
    </a>
  );
}

export function QuotePrivacyNotice() {
  return (
    <p className="mt-3 text-xs leading-relaxed text-on-surface-variant">
      Opening WhatsApp shares your draft with WhatsApp before you send it.{" "}
      <a className="underline underline-offset-2 hover:text-primary-fixed" href={`mailto:${businessEmail}`}>Email us instead</a>
      {" · "}<PrivacyLink />
    </p>
  );
}
