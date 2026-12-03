import { billingLabel, isCountable, servicesById, type Fee, type Service } from "./service-catalog.ts";

type Bounds = { low: number; high: number; open: boolean };
type Line = { service: Service; quantity: number; amount: Bounds | null };
export type Selections = ReadonlyMap<string, number>;
const zero: Bounds = { low: 0, high: 0, open: false };
const currency = new Intl.NumberFormat("en-US");

function checked(value: number) {
  if (!Number.isSafeInteger(value) || value < 0) throw new RangeError("Quantity is too large.");
  return value;
}

export function price(fee: Fee, quantity = 1): Bounds | null {
  if (fee.kind === "custom") return null;
  const low = "amount" in fee ? fee.amount : fee.low;
  const high = "amount" in fee ? fee.amount : fee.high;
  return {
    low: checked(low * quantity),
    high: checked(high * quantity),
    open: fee.kind === "starting" || fee.kind === "open-range",
  };
}

function add(a: Bounds, b: Bounds): Bounds {
  return { low: checked(a.low + b.low), high: checked(a.high + b.high), open: a.open || b.open };
}

export function formatPrice(amount: Bounds | null) {
  if (!amount) return "Quote required";
  const upper = amount.high === amount.low ? "" : " to " + currency.format(amount.high);
  return "PKR " + currency.format(amount.low) + upper + (amount.open ? "+" : "");
}

export function estimate(selections: Selections) {
  const lines: Line[] = [];
  let monthly = zero;
  let oneTime = zero;
  let customCount = 0;
  for (const [id, quantity] of selections) {
    const service = servicesById.get(id);
    if (!service || !Number.isSafeInteger(quantity) || quantity < 1) continue;
    if (!isCountable(service.unit) && quantity !== 1) continue;
    const amount = price(service.fee, quantity);
    lines.push({ service, quantity, amount });
    if (!amount) customCount++;
    else if (service.unit === "Monthly") monthly = add(monthly, amount);
    else oneTime = add(oneTime, amount);
  }
  const customOnly = customCount > 0 && customCount === lines.length;
  return { lines, monthly, oneTime, customCount, firstMonth: customOnly ? null : add(oneTime, monthly) };
}

export type Estimate = ReturnType<typeof estimate>;

export function quoteDraft(result: Estimate) {
  const items = result.lines.map(({ service, amount, quantity }) => {
    const unit = billingLabel(service.unit);
    const billing = isCountable(service.unit) ? "(" + formatPrice(price(service.fee)) + unit + ")" : unit;
    return service.name + " × " + quantity + ": " + formatPrice(amount) + " " + billing;
  });
  return [
    "Hi Nova Sync! Here is my estimate:", ...items, "",
    "One time fees: " + formatPrice(result.oneTime),
    "Ongoing monthly fees: " + formatPrice(result.monthly),
    "First month estimate: " + formatPrice(result.firstMonth),
    ...(result.customCount ? ["Custom quote items are priced separately."] : []),
    "Ad spend is separate.",
  ].join("\n");
}

export type CartAction = { type: "clear" } | { type: "select" | "remove" | "more" | "less"; id: string };
export type Cart = { selections: Selections; result: Estimate; error: string };
export const emptyCart: Cart = { selections: new Map(), result: estimate(new Map()), error: "" };

export function updateCart(cart: Cart, action: CartAction): Cart {
  if (action.type === "clear") return emptyCart;
  const service = servicesById.get(action.id);
  if (!service) return cart;
  const selections = new Map(cart.selections);
  const quantity = selections.get(service.id) ?? 0;
  switch (action.type) {
    case "select": selections.set(service.id, quantity || 1); break;
    case "remove": selections.delete(service.id); break;
    case "more":
    case "less":
      if (!quantity || !isCountable(service.unit)) return cart;
      if (action.type === "less" && quantity === 1) selections.delete(service.id);
      else selections.set(service.id, quantity + (action.type === "more" ? 1 : -1));
      break;
  }
  try {
    checked(selections.get(service.id) ?? 0);
    return { selections, result: estimate(selections), error: "" };
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    return { ...cart, error: "This quantity is too large. Your previous estimate is still available." };
  }
}
