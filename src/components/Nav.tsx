"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { DemoContactPopup } from "@/components/DemoContactPopup";
import { navLinks } from "@/lib/site-content";

export function Nav() {
  const pathname = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDemoPopupOpen, setIsDemoPopupOpen] = useState(false);

  function closeMenu() {
    setIsMenuOpen(false);
    menuButton.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => { if (desktop.matches) setIsMenuOpen(false); };
    desktop.addEventListener("change", onResize);
    return () => desktop.removeEventListener("change", onResize);
  }, []);

  return (
    <>
      <header onKeyDown={(event) => { if (isMenuOpen && event.key === "Escape") closeMenu(); }}
        className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/80 shadow-[0_0_30px_rgba(202,253,0,0.1)] backdrop-blur-md transition-all duration-300">
        <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-4 lg:px-8">
          <Link
            href="/"
            className="font-headline text-2xl font-black italic tracking-tighter text-white"
          >
            <BrandLogo />
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={
                  pathname === link.href
                    ? "border-b-2 border-lime-400 pb-1 font-bold text-lime-400 transition-all duration-300 hover:text-lime-400 active:scale-95"
                    : "font-medium text-zinc-400 transition-all duration-300 hover:text-lime-400 active:scale-95"
                }
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setIsDemoPopupOpen(true)}
            className="hidden rounded bg-primary-fixed px-6 py-5 font-headline text-label-xs uppercase text-on-primary-fixed hover:bg-primary-fixed-dim lg:block"
          >
            Get Started
          </button>

          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            ref={menuButton}
            onClick={() => setIsMenuOpen((current) => !current)}
            className="rounded border border-outline-variant/40 px-3 py-3 font-headline text-label-xs uppercase text-white hover:border-primary-fixed lg:hidden"
          >
            {isMenuOpen ? "Close" : "Menu"}
          </button>
        </div>

        <nav id="mobile-nav" aria-label="Mobile navigation" hidden={!isMenuOpen}
          className="max-h-[calc(100dvh-5rem)] overflow-y-auto lg:hidden"
        >
          <div className="flex flex-col gap-3 px-6 pb-4 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`py-2 ${
                  pathname === link.href
                    ? "font-bold text-lime-400"
                    : "text-zinc-400 hover:text-lime-400"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={closeMenu}
              className="py-2 text-zinc-400 hover:text-lime-400"
            >
              Contact
            </Link>
          </div>
        </nav>
      </header>

      <DemoContactPopup
        isOpen={isDemoPopupOpen}
        onClose={() => setIsDemoPopupOpen(false)}
      />
    </>
  );
}
