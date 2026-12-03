import test from "node:test";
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
