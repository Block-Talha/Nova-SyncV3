import test from "node:test";
import { costPerOutcome, planBudget, serviceFromHash } from "../src/lib/budget.ts";
import { servicePages } from "../src/lib/service-pages.ts";
import assert from "node:assert/strict";
import { categories, isCountable, servicesById } from "../src/lib/service-catalog.ts";
import { emptyCart, estimate, formatPrice, price, quoteDraft, updateCart } from "../src/lib/estimate.ts";

test("33 public services have unique IDs, valid rates and billing units", () => {
  assert.deepEqual(categories.map(c => [c.id, c.services.length]), [
    ["advertising", 6], ["website", 6], ["whatsapp", 5], ["creative", 12], ["operations", 4],
  ]);
  assert.equal(servicesById.size, 33);
  for (const [id, service] of servicesById) {
    assert.ok(id && service.name, id);
    assert.match(service.unit, /^(Monthly|One-time|As quoted|Per (campaign|project|creative|carousel|video))$/, id);
    assert.equal(service.fee.kind === "custom", service.unit === "As quoted", id);
    if (service.fee.kind === "custom") assert.deepEqual(service.fee, { kind: "custom" }, id);
    else {
      const amount = price(service.fee);
      assert.ok(amount.low >= 0 && amount.high >= amount.low, id);
      assert.ok(Number.isSafeInteger(amount.low) && Number.isSafeInteger(amount.high), id);
    }
  }
});

const cases = [
  [[], "PKR 0", "PKR 0", "PKR 0"],
  [[["meta-ads", 1], ["basic-reels", 2]], "PKR 6,000", "PKR 25,000", "PKR 31,000"],
  [[["landing-page-microsite", 1], ["google-ads", 1]], "PKR 25,000 to 40,000", "PKR 35,000", "PKR 60,000 to 75,000"],
  [[["website-design-development", 1], ["automation-maintenance", 1]], "PKR 50,000 to 150,000+", "PKR 7,500+", "PKR 57,500 to 157,500+"],
  [[["advanced-promotional-video", 2]], "PKR 16,000+", "PKR 0", "PKR 16,000+"],
  [[["domain-hosting", 1]], "PKR 0", "PKR 0", "Quote required"],
  [[["domain-hosting", 1], ["google-ads", 1]], "PKR 0", "PKR 35,000", "PKR 35,000"],
];
for (const [entries, ...totals] of cases) {
  test("pricing for " + (entries.map(([id]) => id).join(" + ") || "empty estimate"), () => {
    const result = estimate(new Map(entries));
    assert.deepEqual([result.oneTime, result.monthly, result.firstMonth].map(formatPrice), totals);
    const draft = quoteDraft(result);
    for (const [i, label] of ["One time fees", "Ongoing monthly fees", "First month estimate"].entries()) {
      assert.ok(draft.includes(label + ": " + totals[i]));
    }
    if (entries.some(([id]) => id === "domain-hosting")) {
      assert.match(draft, /Domain & Hosting × 1: Quote required/);
      assert.match(draft, /Custom quote items are priced separately/);
    }
  });
}

test("quantity changes are atomic, remove at zero and preserve other selections", () => {
  const id = "broadcast-campaigns";
  let cart = updateCart(emptyCart, { type: "select", id: "meta-ads" });
  for (const type of ["select", "select", "more"]) cart = updateCart(cart, { type, id });
  assert.equal(cart.result.lines.length, 2);
  assert.equal(cart.result.oneTime.low, 20000);
  assert.equal(updateCart(cart, { type: "more", id: "meta-ads" }), cart);
  assert.equal(updateCart(cart, { type: "remove", id }).result.firstMonth.low, 25000);
  cart = updateCart(cart, { type: "less", id });
  assert.equal(cart.result.oneTime.low, 10000);
  cart = updateCart(cart, { type: "less", id });
  assert.deepEqual([...cart.selections], [["meta-ads", 1]]);
  assert.equal(updateCart(cart, { type: "clear" }), emptyCart);
});

test("invalid entries and overflows cannot change the previous valid estimate", () => {
  for (const invalid of [0, -1, 1.5, Infinity, NaN]) {
    assert.equal(estimate(new Map([["basic-reels", invalid]])).lines.length, 0);
  }
  assert.equal(estimate(new Map([["unknown", 1], ["meta-ads", 2]])).lines.length, 0);
  const selections = new Map([["basic-reels", Math.floor(Number.MAX_SAFE_INTEGER / 3000)]]);
  const cart = { selections, result: estimate(selections), error: "" };
  for (const action of [{ type: "more", id: "basic-reels" }, { type: "select", id: "meta-ads" }]) {
    const next = updateCart(cart, action);
    assert.equal(next.result, cart.result);
    assert.equal(next.selections, cart.selections);
    assert.match(next.error, /too large/);
  }
});

test("a full quote includes every name, quantity, billing and line amount", () => {
  const result = estimate(new Map([...servicesById].map(([id, s]) => [id, isCountable(s.unit) ? 2 : 1])));
  const draft = quoteDraft(result);
  assert.equal(result.lines.length, 33);
  for (const { service, quantity, amount } of result.lines) {
    assert.ok(draft.includes(service.name + " × " + quantity + ": " + formatPrice(amount)), service.id);
  }
  assert.equal(result.customCount, 2);
  assert.match(draft, /Basic Reel Editing × 2: PKR 6,000 \(PKR 3,000\/video\)/);
  assert.match(draft, /Ad spend is separate\./);
});

test("only exact service fragments select a real service in its category", () => {
  assert.equal(servicePages.length, 5);
  const expected = [
    ["meta-ads", "meta-ads", "advertising"],
    ["google-ads", "google-ads", "advertising"],
    ["local-seo", "seo-on-page-local", "website"],
    ["whatsapp-automation", "whatsapp-automation-chatbot", "whatsapp"],
    ["web-design", "website-design-development", "website"],
  ];
  for (const [slug, id, category] of expected) {
    const seed = serviceFromHash("#service=" + slug, servicePages);
    assert.equal(seed.id, id);
    assert.equal(categories[seed.index].id, category);
    const original = updateCart(emptyCart, { type: "select", id: "email-marketing" });
    const action = { type: "select", id: seed.id };
    const cart = updateCart(updateCart(original, action), action);
    assert.deepEqual([...cart.selections], [["email-marketing", 1], [id, 1]]);
  }
  for (const hash of ["", "#contact", "#service=unknown", "#service=meta-ads&price=0",
    "#service=meta-ads%20", "#service=__proto__", "#service=seo-on-page-local"]) {
    assert.equal(serviceFromHash(hash, servicePages), null);
  }
});

test("planned spend stays out of fees, selections and the quote", () => {
  const result = estimate(new Map([["meta-ads", 1]]));
  const amount = servicesById.get("meta-ads").fee.amount;
  const before = quoteDraft(result);
  assert.equal(planBudget(result.firstMonth, "50,000").total.low, amount + 50000);
  assert.deepEqual(planBudget(result.firstMonth, "0").total, result.firstMonth);
  assert.equal(result.firstMonth.low, amount);
  assert.equal(quoteDraft(result), before);
  assert.equal(planBudget(result.firstMonth, " ").total, null);
  for (const value of ["-1", "1.5", "1e8", "NaN", "12,00", "123x", "9".repeat(100), String(Number.MAX_SAFE_INTEGER)]) {
    const plan = planBudget(result.firstMonth, value);
    assert.ok(plan.error, value);
    assert.equal(plan.total, null);
  }
});

test("planning preserves ranges, unknowns and open bounds", () => {
  for (const id of ["website-design-development", "landing-page-microsite", "automation-maintenance"]) {
    const { firstMonth, customCount } = estimate(new Map([[id, 1], ["domain-hosting", 1]]));
    assert.equal(customCount, 1);
    assert.deepEqual(planBudget(firstMonth, "123").total, {
      low: firstMonth.low + 123, high: firstMonth.high + 123, open: firstMonth.open,
    });
  }
  assert.equal(formatPrice(planBudget(null, "100").total), "Quote required");
  assert.deepEqual([100, 25, 5, 0].map(n => costPerOutcome(50000, n)), [500, 2000, 10000, null]);
});
