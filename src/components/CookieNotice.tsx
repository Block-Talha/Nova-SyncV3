"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import styles from "./CookieNotice.module.css";

type SavedChoice = "allow" | "decline";
type Props = {
  choice: SavedChoice | "unset" | null;
  onSave: (value: SavedChoice) => boolean;
};

const reopen = "nova:open-cookie-settings";

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={event => {
      window.dispatchEvent(new CustomEvent(reopen, { detail: event.currentTarget }));
    }}>
      Cookie settings
    </button>
  );
}

export function CookieNotice({ choice, onSave }: Props) {
  const pathname = usePathname();
  const ready = choice !== null;
  const [automatic, setAutomatic] = useState(false);
  const [manual, setManual] = useState(false);
  const [error, setError] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const visible = manual || (automatic && choice === "unset");

  // The estimate bar grows when a price range or a custom quote wraps.
  useLayoutEffect(() => {
    const card = panel.current;
    const bar = document.querySelector<HTMLElement>("main.calc .fixed.bottom-0");
    if (!ready || !card || !bar || !window.ResizeObserver) return;
    const position = () => card.style.setProperty("--estimate-height", bar.offsetHeight + "px");
    position();
    const observer = new ResizeObserver(position);
    observer.observe(bar);
    return () => {
      observer.disconnect();
      card.style.removeProperty("--estimate-height");
    };
  }, [pathname, ready]);

  useEffect(() => {
    if (choice !== "unset") return;
    // The intro removes its SVG both on completion and on a user skip.
    // Read the current state too, so a late hydration cannot miss the end.
    const root = document.querySelector("nova-sync-intro")?.shadowRoot;
    let delay: number;
    const show = () => {
      if (root?.querySelector("svg")) return;
      observer.disconnect();
      delay = window.setTimeout(() => setAutomatic(true), 120);
    };
    const observer = new MutationObserver(show);
    if (root) observer.observe(root, { childList: true });
    show();
    const fallback = window.setTimeout(() => setAutomatic(true), 2500);
    return () => {
      observer.disconnect();
      clearTimeout(delay);
      clearTimeout(fallback);
    };
  }, [choice]);

  useEffect(() => {
    function open(event: Event) {
      if (event instanceof CustomEvent && event.detail instanceof HTMLElement) opener.current = event.detail;
      setError(false);
      setManual(true);
      if (manual) panel.current?.focus({ preventScroll: true });
    }
    window.addEventListener(reopen, open);
    return () => window.removeEventListener(reopen, open);
  }, [manual]);

  function close() {
    setManual(false);
    opener.current?.focus({ preventScroll: true });
    opener.current = null;
  }

  useEffect(() => {
    if (!manual) return;
    panel.current?.focus({ preventScroll: true });
    function escape(event: KeyboardEvent) {
      if (choice !== "unset" && event.key === "Escape" && !event.defaultPrevented) close();
    }
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [manual, choice]);

  function confirm(value: SavedChoice) {
    if (!onSave(value)) {
      setError(true);
      return;
    }
    setError(false);
    close();
  }

  if (choice === null) return null;
  return (
    <aside
      ref={panel}
      aria-labelledby="cookie-title"
      tabIndex={-1}
      inert={!visible}
      data-open={visible}
      className={styles.card}
    >
      <div className={styles.heading}>
        <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
          <path d="M12 2a10 10 0 1 0 10 10 5 5 0 0 1-5-5 5 5 0 0 1-5-5Z" />
          <path d="M8 9h.1M7 14h.1M13 16h.1M12 11h.1" strokeLinecap="round" strokeWidth="2.5" />
        </svg>
        <h2 id="cookie-title">Cookie settings</h2>
        {manual && choice !== "unset" && (
          <button type="button" className={styles.close} onClick={close} aria-label="Close cookie settings">×</button>
        )}
      </div>
      <p>
        Can we use Google Analytics cookies and Vercel Web Analytics to measure visits and quote activity? Both are optional.{" "}
        <Link href="/privacy-policy#analytics">Privacy policy</Link>
      </p>
      {manual && choice !== "unset" && <p>Analytics is {choice === "allow" ? "on" : "off"}.</p>}
      {error && <p role="alert">Analytics is off. We couldn’t save your choice. Check your browser’s storage settings.</p>}
      <div className={styles.actions}>
        <button type="button" onClick={() => confirm("decline")}>Decline analytics</button>
        <button type="button" onClick={() => confirm("allow")}>Allow analytics</button>
      </div>
    </aside>
  );
}
