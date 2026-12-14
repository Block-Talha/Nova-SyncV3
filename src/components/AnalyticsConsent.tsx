"use client";

import { CookieNotice } from "@/components/CookieNotice";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { stopAnalytics, trackPage } from "@/lib/analytics";

const key = "nova-sync:analytics";
const version = 1;
const day = 86_400_000;
const lifetime = 180 * day;
type Status = "unset" | "allowed" | "declined" | "blocked";

function readChoice(): { status: Status; expires?: number } {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return { status: "unset" };
    const choice = JSON.parse(raw);
    const age = Date.now() - choice?.updatedAt;
    if (choice?.version === version && typeof choice.analytics === "boolean" &&
        Number.isSafeInteger(choice.updatedAt) && age >= 0 && age < lifetime) {
      return { status: choice.analytics ? "allowed" : "declined", expires: choice.updatedAt + lifetime };
    }
    localStorage.removeItem(key);
    return { status: "unset" };
  } catch {
    return { status: "blocked" };
  }
}

export function AnalyticsConsent({ paths, children }: { paths: string[]; children: ReactNode }) {
  const pathname = usePathname();
  const [status, setStatus] = useState<Status | null>(null);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    let timer: number;
    function refresh() {
      window.clearTimeout(timer);
      const choice = blocked ? { status: "blocked" as const } : readChoice();
      setStatus(choice.status);
      if (choice.status === "allowed" && paths.includes(pathname)) trackPage(pathname);
      else stopAnalytics();
      if (choice.expires) {
        timer = window.setTimeout(refresh, Math.min(day, choice.expires - Date.now()));
      }
    }
    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener("pageshow", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("storage", refresh);
      window.removeEventListener("pageshow", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [blocked, pathname, paths, status]);

  function choose(analytics: boolean) {
    if (!analytics) stopAnalytics();
    try {
      const value = JSON.stringify({ version, analytics, updatedAt: Date.now() });
      localStorage.setItem(key, value);
      if (localStorage.getItem(key) !== value) throw new Error("Storage unavailable");
      setBlocked(false);
      setStatus(analytics ? "allowed" : "declined");
      return true;
    } catch {
      stopAnalytics();
      try { localStorage.removeItem(key); } catch { /* Storage is disabled. */ }
      setBlocked(true);
      setStatus("blocked");
      return false;
    }
  }

  const choice = status === null ? null
    : status === "allowed" ? "allow"
    : status === "declined" ? "decline"
    : "unset";

  return (
    <>
      {children}
      <CookieNotice choice={choice} onSave={value => choose(value === "allow")} />
    </>
  );
}
