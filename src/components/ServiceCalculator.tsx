"use client";

import { useEffect, useLayoutEffect, useRef, useState, type Dispatch, type KeyboardEvent, type ReactNode } from "react";
import { useEstimateSession } from "@/components/EstimateSession";
import { MaterialIcon } from "@/components/MaterialIcon";
import { planBudget, serviceFromHash, type ServiceSeed } from "@/lib/budget";
import { QuotePrivacyNotice } from "@/components/PrivacyNotice";
import { emptyCart, formatPrice, price, quoteDraft, updateCart, type CartAction, type Estimate } from "@/lib/estimate";
import { billingLabel, categories, isCountable, serviceDescription, type Service } from "@/lib/service-catalog";
import { businessWhatsApp } from "@/lib/site-content";
import { trackQuoteEvent } from "@/lib/analytics";

type CartDispatch = Dispatch<CartAction>;
type Surface = "sheet" | "brief";

function Stepper({ service, quantity, dispatch }: { service: Service; quantity: number; dispatch: CartDispatch }) {
  return (
    <div className="inline-flex items-center gap-2 text-sm tabular-nums">
      <button type="button" className="h-7 w-7 rounded border border-outline-variant/50 hover:border-primary-fixed" aria-label={"Decrease quantity of " + service.name}
        onClick={() => dispatch({ type: "less", id: service.id })}>−</button>
      <span>{quantity}</span>
      <button type="button" className="h-7 w-7 rounded border border-outline-variant/50 hover:border-primary-fixed" aria-label={"Increase quantity of " + service.name}
        onClick={() => dispatch({ type: "more", id: service.id })}>+</button>
    </div>
  );
}

function ServiceRow({ service, quantity, dispatch }: { service: Service; quantity: number; dispatch: CartDispatch }) {
  return (
    <li className="calc-row" data-selected={quantity > 0}>
      <label className="flex cursor-pointer items-start gap-3 p-4 lg:gap-4 lg:p-6">
        <input type="checkbox" checked={quantity > 0} aria-label={service.name}
          className="mt-0.5 h-5 w-5 shrink-0 rounded"
          onChange={event => dispatch({ type: event.target.checked ? "select" : "remove", id: service.id })} />
        <span className="min-w-0 flex-1">
          <span className="block text-lg font-semibold leading-[1.6]">{service.name}</span>
          <span className="mt-1 block text-body-sm text-on-surface-variant">{serviceDescription(service.unit)}</span>
        </span>
        <span className="calc-price max-w-[45%] text-right">
          <strong className="block text-sm leading-[1.6] lg:text-lg">{formatPrice(price(service.fee))}</strong>
          <span className="block text-body-sm text-on-surface-variant">
            {service.unit === "As quoted" ? <>Custom<span className="hidden lg:inline"> scope</span></> : billingLabel(service.unit)}
          </span>
        </span>
      </label>
      {quantity > 0 && isCountable(service.unit) && (
        <div className="-mt-1 pb-4 pl-12 lg:pb-6 lg:pl-[60px]"><Stepper {...{ service, quantity, dispatch }} /></div>
      )}
    </li>
  );
}

function Modal({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    dialog.showModal();
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previousOverflow;
      dialog.close();
    };
  }, []);
  return (
    <dialog ref={ref} aria-labelledby="estimate-dialog-title"
      onCancel={event => { event.preventDefault(); onClose(); }}
      className="overflow-y-auto rounded-xl border border-outline-variant/30 bg-surface-container p-6 shadow-2xl lg:p-8">
      <div className="mb-4 flex items-center justify-between gap-2 border-b border-outline-variant/30 pb-4">
        <h2 id="estimate-dialog-title" className="font-headline text-title-md">{title}</h2>
        <button onClick={onClose} aria-label={"Close " + title} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-container-low text-on-surface-variant">
          <MaterialIcon name="close" className="text-xl" />
        </button>
      </div>
      {children}
    </dialog>
  );
}

function Summary({ result, dispatch, mobile, onQuote, budget, setBudget }: {
  result: Estimate; dispatch: CartDispatch; mobile?: boolean; onQuote: () => void;
  budget: string; setBudget: (value: string) => void;
}) {
  const { total, error } = planBudget(result.firstMonth, budget);
  const hint = mobile ? "mobile-budget-hint" : "budget-hint";
  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-3 border-b border-outline-variant/30 pb-4">
        {mobile ? <p>Agency fees</p> : <h2 id="desktop-estimate" className="font-headline text-title-md">Your estimate</h2>}
        <button className="text-sm text-on-surface-variant hover:text-primary-fixed disabled:opacity-50"
          disabled={!result.lines.length && !budget} onClick={() => dispatch({ type: "clear" })}>Clear all</button>
      </div>
      {result.lines.length ? (
        <ul aria-label="Selected services" className="max-h-60 space-y-2 overflow-y-auto overscroll-contain lg:max-h-80">
          {result.lines.map(({ service, quantity, amount }) => (
            <li key={service.id} className="flex flex-wrap items-center gap-2 border-b border-outline-variant/20 py-3 text-body-sm last:border-0 lg:py-3.5">
              <div className="min-w-[8rem] flex-1">
                <p>{service.name}{quantity > 1 && " × " + quantity}</p>
                <p className="calc-price text-on-surface-variant">{formatPrice(amount)}{service.unit === "Monthly" && " /mo"}</p>
              </div>
              {mobile && isCountable(service.unit) && <Stepper {...{ service, quantity, dispatch }} />}
              <button aria-label={"Remove " + service.name} className="h-7 w-7 text-on-surface-variant hover:text-white"
                onClick={() => dispatch({ type: "remove", id: service.id })}>×</button>
            </li>
          ))}
        </ul>
      ) : <p className="py-5 text-sm text-on-surface-variant">Select a service to start your estimate.</p>}
      <div className="calc-totals mt-4 border-t border-outline-variant/30 pt-4 lg:mt-6 lg:pt-5">
        <dl className="space-y-3 text-body-sm">
          <div className="flex flex-wrap justify-between gap-x-2"><dt className="text-on-surface-variant">One time fees</dt><dd>{formatPrice(result.oneTime)}</dd></div>
          <div className="flex flex-wrap justify-between gap-x-2"><dt className="text-on-surface-variant">Ongoing monthly fees</dt><dd>{formatPrice(result.monthly)}</dd></div>
          <div className="calc-total flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-outline-variant/30 pt-3">
            <dt className="font-headline text-title-md lg:text-lg lg:tracking-normal">First month agency fees</dt>
            <dd className="font-headline text-[28px] font-extrabold leading-tight text-primary-fixed lg:text-headline-lg">{formatPrice(result.firstMonth)}</dd>
          </div>
        </dl>
        {result.customCount > 0 && <p className="mt-2 text-sm text-on-surface-variant">{result.firstMonth && "+ custom quote items. "}Custom quote items are priced separately.</p>}
      </div>
      <p className="mt-6 flex items-center gap-2 text-body-sm text-on-surface-variant lg:mt-8">
        <MaterialIcon name="info" className="text-primary-fixed" />Ad spend is separate
      </p>
      <details className="my-4 rounded-lg border border-outline-variant/40 p-3 text-sm">
        <summary className="cursor-pointer font-semibold text-primary-fixed">Plan a media budget (optional)</summary>
        <label className="mt-3 block">
          First month ad spend (PKR)
          <input
            type="text" inputMode="numeric" autoComplete="off" placeholder="0"
            className="mt-2 w-full rounded border-outline-variant bg-surface-dim"
            value={budget} onChange={event => setBudget(event.target.value)}
            aria-invalid={!!error} aria-describedby={hint}
          />
        </label>
        <p id={hint} className="mt-2 leading-relaxed text-on-surface-variant">
          For planning only. Excluded from agency fees and your WhatsApp draft.
          {result.customCount > 0 && " Items requiring a custom quote are excluded from the total."}
        </p>
        <p role="status" className="mt-2 break-words font-bold">
          {error || (budget.trim() && <>Planned first month total including ads
            <span className="block text-base text-primary-fixed">{formatPrice(total)}</span>
          </>)}
        </p>
      </details>
      <button className="calc-action w-full text-sm" disabled={!result.lines.length} onClick={onQuote}>
        <MaterialIcon name="chat" />Request quote on WhatsApp
      </button>
      <QuotePrivacyNotice />
    </>
  );
}

export function ServiceCalculator({ services }: { services: ServiceSeed[] }) {
  const { cart: draftCart, setCart, budget, setBudget, activeIndex, setActiveIndex } = useEstimateSession();
  const cart = draftCart ?? emptyCart;
  const lastHash = useRef("");
  const started = useRef(false);
  const [surface, setSurface] = useState<Surface | null>(null);
  const [showDraft, setShowDraft] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = categories[activeIndex];
  const { result } = cart;
  const total = formatPrice(result.firstMonth);
  const draft = quoteDraft(result);

  useEffect(() => {
    function selectFromLocation() {
      const hash = window.location.hash;
      if (hash === lastHash.current) return;
      lastHash.current = hash;
      const seed = serviceFromHash(hash, services);
      if (!seed) return;
      setActiveIndex(seed.index);
      setCart(previous => updateCart(previous ?? emptyCart, { type: "select", id: seed.id }));
    }
    selectFromLocation();
    window.addEventListener("hashchange", selectFromLocation);
    window.addEventListener("popstate", selectFromLocation);
    return () => {
      window.removeEventListener("hashchange", selectFromLocation);
      window.removeEventListener("popstate", selectFromLocation);
    };
  }, [services, setActiveIndex, setCart]);

  useEffect(() => {
    const tab = tabs.current[activeIndex];
    const first = tabs.current[0];
    if (tab?.parentElement && first) tab.parentElement.scrollLeft = tab.offsetLeft - first.offsetLeft;
  }, [activeIndex]);

  function dispatch(action: CartAction) {
    if (action.type === "clear") setBudget("");
    if (action.type === "clear" || action.type === "remove") {
      const seed = serviceFromHash(window.location.hash, services);
      if (seed && (action.type === "clear" || action.id === seed.id)) {
        lastHash.current = "";
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    }
    setCart(previous => updateCart(previous ?? emptyCart, action));
  }

  useEffect(() => {
    const breakpoint = window.matchMedia("(min-width: 1024px)");
    function closeOnResize() {
      setSurface(null);
      setShowDraft(false);
    }
    breakpoint.addEventListener("change", closeOnResize);
    return () => breakpoint.removeEventListener("change", closeOnResize);
  }, []);

  function navigateTabs(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = categories.length;
    const positions: Record<string, number> = {
      ArrowLeft: (index - 1 + count) % count, ArrowRight: (index + 1) % count, Home: 0, End: count - 1,
    };
    const next = positions[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActiveIndex(next);
    tabs.current[next]?.focus();
  }

  function updateSelection(action: CartAction) {
    dispatch(action);
    if (action.type === "select" && !started.current) {
      started.current = true;
      trackQuoteEvent("calculator_start");
    }
  }

  function openWhatsApp() {
    if (!result.lines.length) return;
    const url = new URL(businessWhatsApp);
    url.searchParams.set("text", draft);
    // Keep the itemized query out of site-wide outbound-link click tracking.
    window.open(url.href, "_blank", "noopener,noreferrer");
    setShowDraft(true);
    trackQuoteEvent("whatsapp_quote_click");
  }

  function close() {
    setSurface(null);
    setShowDraft(false);
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-12">
      <div className="min-w-0 lg:col-span-7">
        <div role="tablist" aria-label="Service categories" className="flex gap-2 overflow-x-auto border-b border-outline-variant/30 pb-2 [scrollbar-width:none] lg:flex-wrap">
          {categories.map((category, index) => (
            <button key={category.id} role="tab" id={"tab-" + category.id} aria-selected={activeIndex === index}
              aria-controls={"panel-" + category.id} tabIndex={activeIndex === index ? 0 : -1}
              ref={node => { tabs.current[index] = node; }}
              onKeyDown={event => navigateTabs(event, index)} onClick={() => setActiveIndex(index)}
              className="shrink-0 rounded border border-outline-variant/30 bg-surface-container-low px-3.5 py-2 font-headline text-label-xs uppercase text-on-surface-variant aria-selected:border-primary-fixed aria-selected:bg-primary-fixed aria-selected:text-on-primary-fixed lg:px-4 lg:py-2.5">
              {category.tab}
            </button>
          ))}
        </div>
        {categories.map(category => (
          <section key={category.id} role="tabpanel" id={"panel-" + category.id} aria-labelledby={"tab-" + category.id} hidden={active !== category}>
            {active === category && <>
              <div className="my-6 flex items-center justify-between gap-4 lg:mt-8">
                <h2 className="font-headline text-[28px] font-extrabold leading-[1.2] tracking-[-.02em] lg:text-headline-lg">{category.title}</h2>
                <span className="shrink-0 text-body-sm text-on-surface-variant">{category.services.filter(s => cart.selections.has(s.id)).length} selected</span>
              </div>
              <ul className="space-y-3 lg:space-y-4">{category.services.map(service => (
                <ServiceRow key={service.id} service={service} quantity={cart.selections.get(service.id) ?? 0} dispatch={updateSelection} />
              ))}</ul>
            </>}
          </section>
        ))}
      </div>
      <aside aria-labelledby="desktop-estimate" className="sticky top-28 hidden min-w-0 rounded-xl border border-outline-variant/30 bg-surface-container p-8 shadow-2xl lg:col-span-5 lg:block">
        <Summary {...{ result, dispatch, budget, setBudget }} onQuote={() => setSurface("brief")} />
      </aside>
      <div className="fixed inset-x-0 bottom-0 z-40 flex flex-wrap items-center justify-between gap-2 border-t border-outline-variant/40 bg-surface-container/95 px-4 pb-[calc(.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-md lg:hidden">
        <div className="min-w-0 flex-1">
          <p className="font-headline text-label-xs uppercase text-on-surface-variant">First month est.</p>
          <p className="calc-price font-headline text-title-md text-primary-fixed">{total}</p>
          {result.firstMonth && result.customCount > 0 && <p className="text-xs">+ custom quote items</p>}
        </div>
        <button className="calc-action font-headline text-label-xs uppercase" onClick={() => setSurface("sheet")}>View estimate</button>
      </div>
      <p className="sr-only" aria-live="polite" aria-atomic="true">First month estimate: {total}{result.customCount > 0 && ", custom pricing pending"}.</p>
      {cart.error && <p role="alert" className="text-error">{cart.error}</p>}
      {surface && <Modal title={surface === "brief" ? "WhatsApp Quote Brief" : "Your estimate"} onClose={close}>
        {surface === "sheet" ? (
          <>
            <Summary {...{ result, dispatch, budget, setBudget }} mobile onQuote={openWhatsApp} />
            {showDraft && result.lines.length > 0 && <details className="mt-4 text-sm">
              <summary className="cursor-pointer">View or copy your quote brief</summary>
              <p className="mt-3 whitespace-pre-wrap">{draft}</p>
            </details>}
          </>
        ) : <>
          <p className="whitespace-pre-wrap rounded-lg bg-surface-container-low p-4 text-body-sm">{draft}</p>
          <QuotePrivacyNotice />
          <div className="mt-6 flex flex-wrap justify-end gap-4 text-sm">
            <button className="rounded px-4 py-2 hover:text-primary-fixed" onClick={close}>Close</button>
            <button className="calc-action" onClick={openWhatsApp}>Open WhatsApp</button>
          </div>
        </>}
      </Modal>}
    </div>
  );
}
