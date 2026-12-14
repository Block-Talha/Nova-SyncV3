type QuoteEvent = "calculator_start" | "whatsapp_quote_click";
type Measurement = { name: "page_view" | QuoteEvent; path: string };
const measurementId = "G-NCDVD930LK";
const disableKey = `ga-disable-${measurementId}` as const;
type AnalyticsWindow = Window & {
  dataLayer: IArguments[];
  vaq: unknown[][];
  va: (...args: unknown[]) => void;
  [disableKey]?: boolean;
};

let frame: HTMLIFrameElement | null = null;
let currentPath: string | null = null;
let send: ((event: Measurement) => void) | undefined;
let pending: Measurement[] = [];

function initialise(target: AnalyticsWindow) {
  // Register before either SDK. Withdrawal must discard queued events, even
  // when an SDK normally flushes its batch on pagehide or visibilitychange.
  for (const type of ["pagehide", "visibilitychange", "freeze"]) {
    target.addEventListener(type, (event) => {
      if (target[disableKey]) event.stopImmediatePropagation();
    }, true);
  }
  target.dataLayer = [];
  const gtag: (...args: unknown[]) => void = function () {
    // Google expects the arguments object for each command.
    // eslint-disable-next-line prefer-rest-params
    target.dataLayer.push(arguments);
  };
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  // GTM configures the destination. Keep page views manual for client navigation.
  gtag("set", {
    page_location: location.origin + currentPath,
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_referrer: "",
  });

  target.vaq = [];
  target.va = (...args) => target.vaq.push(args);
  const google = document.querySelector<HTMLTemplateElement>("head #google-tag");
  if (google) target.document.head.append(target.document.importNode(google.content, true));
  const vercel = target.document.createElement("script");
  vercel.src = "/_vercel/insights/script.js";
  vercel.dataset.disableAutoTrack = "1";
  target.document.head.append(vercel);

  send = ({ name, path }) => {
    gtag("event", name, { page_location: location.origin + path });
    if (name === "page_view") target.va("pageview", { path });
  };
  pending.forEach(send);
  pending = [];
}

function measure(name: Measurement["name"]) {
  if (!currentPath) return;
  const event = { name, path: currentPath };
  if (send) send(event);
  else pending.push(event);
}

export function trackQuoteEvent(name: QuoteEvent) {
  measure(name);
}

export function trackPage(path: string) {
  if (path === currentPath) return;
  currentPath = path;
  if (!frame) {
    // Keep automatic form/link listeners off the site document. Removing this
    // browsing context also stops both loaded SDKs without resetting the cart.
    const element = document.createElement("iframe");
    frame = element;
    element.style.cssText = "position:fixed;visibility:hidden;pointer-events:none;width:1px;height:1px;top:0;left:0;border:none";
    element.setAttribute("aria-hidden", "true");
    element.tabIndex = -1;
    element.title = "Optional analytics";
    element.referrerPolicy = "no-referrer";
    element.src = "/analytics-frame.html";
    element.onload = () => {
      if (element === frame && element.contentWindow) {
        initialise(element.contentWindow as AnalyticsWindow);
      }
    };
    document.body.append(element);
  }
  measure("page_view");
}

export function stopAnalytics() {
  const target = frame?.contentWindow as AnalyticsWindow | null;
  if (target) target[disableKey] = true;
  frame?.remove();
  frame = null;
  currentPath = null;
  send = undefined;
  pending = [];

  // Include cookies from visits before opt-in controls were introduced.
  try {
    const labels = location.hostname.split(".");
    for (const cookie of document.cookie.split(";")) {
      const name = cookie.split("=")[0].trim();
      if (name !== "_ga" && !name.startsWith("_ga_")) continue;
      const expire = `${name}=; Max-Age=0; Path=/`;
      document.cookie = expire;
      for (let i = 0; i < labels.length - 1; i++) {
        document.cookie = `${expire}; Domain=${labels.slice(i).join(".")}`;
      }
    }
  } catch {
    // The browser may block cookie access entirely.
  }
}
