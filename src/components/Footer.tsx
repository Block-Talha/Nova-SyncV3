import Link from "next/link";
import type { SVGProps } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { businessEmail, businessWhatsApp, navLinks } from "@/lib/site-content";

function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M6.43 8.64A1.64 1.64 0 1 0 6.43 5.36a1.64 1.64 0 0 0 0 3.28ZM5 19h2.86V10.36H5V19Zm4.64 0h2.85v-4.83c0-1.27.24-2.5 1.82-2.5 1.56 0 1.58 1.46 1.58 2.58V19H18.75v-5.32c0-2.61-.56-4.62-3.6-4.62-1.46 0-2.43.8-2.83 1.56h-.04v-1.26H9.64c.04.82 0 8.64 0 8.64Z" />
    </svg>
  );
}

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
            Digital growth systems for ambitious businesses locally and worldwide.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="https://www.linkedin.com/company/novasyncsolution/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-colors duration-200 hover:border-lime-400 hover:text-lime-400"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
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
