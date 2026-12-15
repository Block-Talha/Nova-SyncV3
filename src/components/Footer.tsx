import Link from "next/link";
import type { SVGProps } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { businessEmail, businessProfiles, businessWhatsApp, navLinks } from "@/lib/site-content";

function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M6.43 8.64A1.64 1.64 0 1 0 6.43 5.36a1.64 1.64 0 0 0 0 3.28ZM5 19h2.86V10.36H5V19Zm4.64 0h2.85v-4.83c0-1.27.24-2.5 1.82-2.5 1.56 0 1.58 1.46 1.58 2.58V19H18.75v-5.32c0-2.61-.56-4.62-3.6-4.62-1.46 0-2.43.8-2.83 1.56h-.04v-1.26H9.64c.04.82 0 8.64 0 8.64Z" />
    </svg>
  );
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" {...props}>
      <rect x="5.5" y="5.5" width="13" height="13" rx="3.8" />
      <circle cx="12" cy="12" r="3.1" />
      <circle cx="16" cy="8" r="0.95" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.5 19v-6h2.1l.4-2.5h-2.5V9c0-.75.3-1.5 1.5-1.5h1.2V5.2A15 15 0 0 0 14 5c-2.35 0-3.5 1.45-3.5 3.8v1.7H8V13h2.5v6z" />
    </svg>
  );
}

function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="-8 -8 40 40" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.847h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.153h7.594l5.243 6.932 6.064-6.932Zm-1.29 19.492h2.039L6.486 3.24H4.298l13.313 17.405Z" />
    </svg>
  );
}

const socialIconClass = "flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-colors duration-200 hover:border-lime-400 hover:text-lime-400";

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/novasyncsolution/", Icon: LinkedInIcon },
  {
    label: "Instagram",
    href: businessProfiles.instagram + "?utm_source=ig_web_button_share_sheet&cnvx=ZDNlZDc0MzIxNw==",
    Icon: InstagramIcon,
  },
  { label: "Facebook", href: businessProfiles.facebook, Icon: FacebookIcon },
  { label: "X (Twitter)", href: "", Icon: XIcon },
];

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative z-20 w-full border-t border-white/5 bg-zinc-950 py-16"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-12 px-4 sm:px-6 md:flex-row md:px-8">
        <div className="ml-2 border-l-4 border-lime-400 pl-4 sm:ml-4 sm:pl-5 md:ml-8 md:pl-6">
          <div
            className="mb-4 text-xl font-black italic text-white"
            style={{ fontFamily: "Plus Jakarta Sans" }}
          >
            <BrandLogo compact />
          </div>
          <p className="max-w-xs text-sm text-zinc-500">
            Digital marketing, websites and WhatsApp automation for businesses across industries.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {socialLinks.map(({ label, href, Icon }) => href ? (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className={socialIconClass}
              >
                <Icon className="h-4 w-4" />
              </a>
            ) : (
              <span key={label} role="img" aria-label={label} className={socialIconClass}>
                <Icon className="h-4 w-4" />
              </span>
            ))}
          </div>
          <p className="mt-6 text-sm text-zinc-500">
            &copy; 2026 Nova Sync. Digital Growth Systems.
          </p>
        </div>

        <div className="flex flex-col gap-12 text-sm sm:flex-row md:gap-24">
          <div className="flex flex-col gap-4">
            <span className="mb-2 font-bold text-white">Navigation</span>
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="block text-zinc-400 transition-all duration-200 first-of-type:text-lime-400 hover:translate-x-1 hover:text-white"
              >
                {label}
              </Link>
            ))}
            <Link className="text-zinc-400 hover:text-white" href="/faqs">FAQs</Link>
            <Link className="text-zinc-400 hover:text-white" href="/privacy-policy">Privacy policy</Link>
          </div>

          <div className="flex flex-col gap-4">
            <span className="mb-2 font-bold text-white">Contact</span>
            <a href={`mailto:${businessEmail}`} className="text-zinc-400 hover:text-white">
              Email
            </a>
            <a href={businessWhatsApp} className="text-zinc-400 hover:text-white">
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
