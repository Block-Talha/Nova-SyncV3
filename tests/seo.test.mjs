// Run after next build. Inspect HTML without executing scripts or hydrating React.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";
import html from "next/dist/compiled/node-html-parser/index.js";
import { servicePages } from "../src/lib/service-pages.ts";

const origin = "https://www.novasyncservices.online";
const paths = ["/", "/pricings", "/faqs", "/privacy-policy", ...servicePages.map(p => "/services/" + p.slug)];
const read = file => readFileSync(".next/server/app/" + file, "utf8");
const pages = paths.map(path => {
  const doc = html.parse(read((path === "/" ? "index" : path.slice(1)) + ".html"));
  const schema = doc.querySelectorAll('script[type="application/ld+json"]').flatMap(script => {
    const data = JSON.parse(script.rawText);
    assert.equal(data["@context"], "https://schema.org");
    return data["@graph"] || [data];
  });
  doc.querySelectorAll("script,style,noscript").forEach(node => node.remove());
  return { path, doc, schema, title: doc.querySelector("title").text, h1: doc.querySelector("h1").text };
});

test("sitemap, unique titles, headings and self canonicals agree", () => {
  const urls = [...read("sitemap.xml.body").matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
  assert.deepEqual(urls.sort(), paths.map(path => path === "/" ? origin : origin + path).sort());
  assert.equal(new Set(pages.map(p => p.title)).size, paths.length);
  assert.equal(new Set(pages.map(p => p.h1)).size, paths.length);
  for (const { path, doc, title } of pages) {
    const url = path === "/" ? origin : origin + path;
    assert.equal(doc.querySelectorAll("title").length, 1);
    assert.equal(doc.querySelectorAll("h1").length, 1);
    assert.equal(title.split(" | Nova Sync Services").length, 2);
    assert.ok(title.endsWith(" | Nova Sync Services"));
    assert.equal(doc.querySelector("html").getAttribute("lang"), "en");
    assert.equal(doc.querySelectorAll('link[rel="canonical"]').length, 1);
    assert.equal(doc.querySelector('link[rel="canonical"]').getAttribute("href"), url);
    const meta = key => {
      const tags = doc.querySelectorAll(`meta[name="${key}"],meta[property="${key}"]`);
      assert.equal(tags.length, 1, `${path} should have exactly one ${key}`);
      return tags[0].getAttribute("content");
    };
    assert.ok(meta("description").length > 30);
    assert.equal(meta("og:url"), url);
    const image = origin + "/nova-sync-glass-v1.jpg";
    assert.equal(meta("og:site_name"), "Nova Sync Services");
    assert.equal(meta("og:type"), "website");
    assert.equal(meta("og:image:secure_url"), image);
    assert.equal(meta("og:image:type"), "image/jpeg");
    assert.equal(meta("og:image:width"), "1200");
    assert.equal(meta("og:image:height"), "630");
    assert.equal(meta("twitter:card"), "summary_large_image");
    assert.doesNotMatch(meta("robots"), /noindex|nofollow/);
    assert.equal(doc.querySelectorAll('meta[name="keywords"],link[hreflang]').length, 0);
    for (const prefix of ["og:", "twitter:"]) {
      assert.equal(meta(prefix + "title"), title);
      assert.equal(meta(prefix + "description"), meta("description"));
      assert.equal(meta(prefix + "image"), image);
      assert.equal(meta(prefix + "image:alt"), "Nova Sync beside a hand holding a glass logo card in soft lime light");
    }
  }
});

test("structured data describes the rendered service, brand and breadcrumb", () => {
  for (const { path, doc, schema, h1 } of pages) {
    const get = type => schema.find(item => item["@type"] === type);
    const org = get("Organization");
    assert.equal(org["@id"], origin + "/#organization");
    assert.equal(get("WebSite").publisher["@id"], org["@id"]);
    assert.equal(org.name, "Nova Sync Services");
    for (const profile of org.sameAs) {
      assert.ok(doc.querySelectorAll("footer a").some(a => a.getAttribute("href").split("?")[0] === profile));
    }
    if (path !== "/") {
      const items = get("BreadcrumbList").itemListElement;
      assert.equal(items.at(-1).item, origin + path);
      assert.equal(items.at(-1).name, doc.querySelector('nav [aria-current="page"]').text);
    }
    if (path.startsWith("/services/")) {
      const service = get("Service");
      const page = servicePages.find(p => path.endsWith("/" + p.slug));
      assert.equal(page.heading, h1);
      assert.equal(service.provider["@id"], org["@id"]);
      assert.equal(service.url, origin + path);
      assert.equal(service["@id"], origin + path + "#service");
      assert.ok(doc.querySelector("main").text.includes(service.description));
      assert.ok(doc.querySelector('main a[href="/pricings#service=' + page.slug + '"]'));
      assert.ok(doc.querySelector('main a[href="/pricings"]'));
      assert.ok(doc.querySelector("main").text.includes("Hypothetical example"));
    }
  }
});

test("links, seven sector paths, all FAQ answers and cost examples work without JavaScript", () => {
  for (const { doc, path } of pages) {
    for (const a of doc.querySelectorAll("a")) {
      const href = a.getAttribute("href");
      assert.ok(href && href !== "#");
      const url = new URL(href, origin + path);
      if (url.origin !== origin) continue;
      const dest = pages.find(p => p.path === url.pathname);
      assert.ok(dest, href);
      if (!url.hash) continue;
      if (url.hash.startsWith("#service=")) {
        assert.equal(url.pathname, "/pricings");
        assert.ok(servicePages.some(p => url.hash === "#service=" + p.slug));
      } else assert.ok(dest.doc.querySelector(url.hash), href);
    }
  }
  const page = path => pages.find(p => p.path === path).doc;
  const links = page("/").querySelectorAll("#solutions a");
  assert.equal(links[0].querySelector("h3").text, "E-commerce");
  assert.deepEqual(links.map(a => a.getAttribute("href").split("/").pop()),
    ["meta-ads", "local-seo", "meta-ads", "google-ads", "web-design", "whatsapp-automation", "meta-ads"]);
  assert.equal(page("/faqs").querySelectorAll("main details p").length, 18);
  assert.equal(page("/pricings").querySelectorAll("main dl > div > dt").filter(dt => dt.parentNode.parentNode.parentNode.tagName === "DETAILS").length, 33);
  assert.match(page("/pricings").querySelector("#booking-cost").text, /PKR 10,000/);
  assert.ok(page("/privacy-policy").querySelector("#cookie-settings"));
});

test("public copy, links, metadata, image descriptions and JSON-LD are location neutral", () => {
  const countries = new Intl.DisplayNames(["en"], { type: "region", fallback: "none" });
  const names = ["Hyderabad", "Sindh", "Karachi", "Pakistani", "en-PK"];
  for (const a of "ABCDEFGHIJKLMNOPQRSTUVWXYZ") for (const b of "ABCDEFGHIJKLMNOPQRSTUVWXYZ") {
    const name = countries.of(a + b);
    if (name) names.push(name);
  }
  const pattern = new RegExp("\\b(" + names.map(s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")\\b", "i");
  for (const { doc, schema } of pages) {
    const attrs = doc.querySelectorAll("meta,img,a,link,input,[aria-label]").map(node =>
      ["alt", "href", "content", "placeholder", "aria-label"].map(key => node.getAttribute(key)).join(" "));
    assert.doesNotMatch(doc.text + " " + attrs.join(" ") + " " + JSON.stringify(schema), pattern);
  }
  for (const file of ["llms.txt", "site.webmanifest"]) assert.doesNotMatch(readFileSync("public/" + file, "utf8"), pattern);
});
