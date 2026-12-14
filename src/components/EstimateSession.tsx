"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Cart } from "@/lib/estimate";

// The layout survives client navigation. Keep the draft in this tab's React
// tree only, without loading the price catalogue on unrelated pages.
function useDraft() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [budget, setBudget] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  return { cart, setCart, budget, setBudget, activeIndex, setActiveIndex };
}

const Session = createContext<ReturnType<typeof useDraft> | null>(null);

export function EstimateSession({ children }: { children: ReactNode }) {
  return <Session.Provider value={useDraft()}>{children}</Session.Provider>;
}

export function useEstimateSession() {
  const session = useContext(Session);
  if (!session) throw new Error("Missing estimate session");
  return session;
}
