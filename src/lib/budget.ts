import type { Estimate } from "./estimate.ts";
import { categories } from "./service-catalog.ts";

export type ServiceSeed = { slug: string; catalogId: string };

export function serviceFromHash(hash: string, services: readonly ServiceSeed[]) {
  const service = services.find(({ slug }) => hash === "#service=" + slug);
  if (!service) return null;
  const index = categories.findIndex(category =>
    category.services.some(item => item.id === service.catalogId)
  );
  return index < 0 ? null : { index, id: service.catalogId };
}

// This projection never becomes a cart item or part of the agency quote.
export function planBudget(firstMonth: Estimate["firstMonth"], input: string) {
  const raw = input.trim();
  if (!raw) return { total: null, error: "" };
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(raw)) {
    return { total: null, error: "Enter zero or a positive whole amount in PKR." };
  }
  const media = Number(raw.replaceAll(",", ""));
  if (!Number.isSafeInteger(media + (firstMonth?.high ?? 0))) {
    return { total: null, error: "That amount is too large. Enter a smaller budget." };
  }
  const total = firstMonth && {
    low: firstMonth.low + media,
    high: firstMonth.high + media,
    open: firstMonth.open,
  };
  return { total, error: "" };
}

export const exampleMediaSpend = 50_000;

export function costPerOutcome(spend: number, count: number) {
  return count > 0 ? spend / count : null;
}
