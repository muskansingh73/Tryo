import dns from "node:dns/promises";
import * as cheerio from "cheerio";

const isPrivate = (ip) =>
  /^(0\.|10\.|127\.|169\.254\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip) ||
  ip === "::1" || /^(fc|fd|fe80)/i.test(ip);

// Fetches a page safely: blocks private addresses, follows up to 3 redirects, 8s timeout.
export async function safeFetch(startUrl) {
  let current = startUrl;
  for (let i = 0; i < 4; i++) {
    const u = new URL(current);
    if (!["http:", "https:"].includes(u.protocol)) throw new Error("Only http and https links are allowed.");
    let addrs;
    try { addrs = await dns.lookup(u.hostname, { all: true }); }
    catch { throw new Error("We could not find that website."); }
    if (addrs.some((a) => isPrivate(a.address))) throw new Error("That address is not allowed.");

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8000);
    const t0 = Date.now();
    try {
      const res = await fetch(u, { redirect: "manual", signal: ctrl.signal, headers: { "User-Agent": "TryoSEOChecker/1.0" } });
      const loc = res.headers.get("location");
      if (res.status >= 300 && res.status < 400 && loc) { current = new URL(loc, u).href; continue; }
      const full = await res.text();
      return { html: full.slice(0, 500000), bytes: full.length, status: res.status, ms: Date.now() - t0, finalUrl: u.href };
    } catch (e) {
      throw new Error(e.name === "AbortError" ? "The website took too long to respond." : "We could not reach that website.");
    } finally { clearTimeout(timer); }
  }
  throw new Error("Too many redirects.");
}

// Checks that a file such as /robots.txt exists and looks like the real thing (not a SPA fallback page).
export async function probe(url, looksLike) {
  try {
    const r = await safeFetch(url);
    return r.status === 200 && looksLike.test(r.html) && !/^\s*<!doctype html|^\s*<html/i.test(r.html);
  } catch { return false; }
}

// ---------- helpers ----------
// ---------- helpers ----------
const clean = (s) => (s || "").replace(/\s+/g, " ").trim();

const STOP = new Set(("the and for are but not you your with that this have from they will would there their what about which when make like time just know take into year good some could them other than then now look only come its over think also back after use two how our work first well way even new want because any these give day most been were has can all more one out get was who its may see here such very each many much both while where should those being does did off per via using used into").split(" "));

function keywords(text) {
  const counts = new Map();
  for (const w of text.toLowerCase().match(/[a-z][a-z'-]{3,}/g) || []) {
    if (!STOP.has(w)) counts.set(w, (counts.get(w) || 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([word, count]) => ({ word, count }));
}

const CATEGORIES = ["Technical SEO", "On-page SEO", "Content and links", "Rich results"];
const grade = (s) => (s >= 85 ? "A" : s >= 70 ? "B" : s >= 50 ? "C" : s >= 35 ? "D" : "F");
const band = (s) => (s >= 85 ? "Excellent" : s >= 70 ? "Good" : s >= 50 ? "Fair" : "Poor");
const range = (n, passMin, passMax, warnMin, warnMax) =>
  n >= passMin && n <= passMax ? "pass" : n >= warnMin && n <= warnMax ? "warn" : "fail";

// ---------- analysis (cheerio) ----------
// All check weights add up to 100, so a weight is exactly the number of points it is worth.
export function analyse({ html, bytes = html.length, status = 200, ms, finalUrl, robots = false, sitemap = false }) {
  const $ = cheerio.load(html);
  const host = new URL(finalUrl).hostname.replace(/^www\./, "");

  // Returns the content of a <meta>, or null when the tag does not exist.
  const meta = (key, by = "name") => {
    const el = $("meta").filter((_, e) => ($(e).attr(by) || "").toLowerCase() === key).first();
    return el.length ? clean(el.attr("content")) : null;
  };
  const linkHas = (word) => $("link").filter((_, e) => ($(e).attr("rel") || "").toLowerCase().includes(word)).length > 0;

  const title = clean($("title").first().text());
  const desc = meta("description") || "";
  const h1s = $("h1");
  const h1Text = h1s.length ? clean(h1s.first().text()) : "";
  const h2Count = $("h2").length;
  const imgs = $("img");
  const noAlt = imgs.filter((_, e) => $(e).attr("alt") === undefined).length;

  let internal = 0, external = 0;
  $("a[href]").each((_, e) => {
    const href = ($(e).attr("href") || "").trim();
    if (!href || /^(#|mailto:|tel:|javascript:)/i.test(href)) return;
    try {
      const h = new URL(href, finalUrl).hostname.replace(/^www\./, "");
      h === host ? internal++ : external++;
    } catch { /* ignore bad links */ }
  });

  const robotsMeta = (meta("robots") || "").toLowerCase();
  const ogCount = ["og:title", "og:description", "og:image"].filter((k) => meta(k, "property") !== null).length;
  const hasSchema = $('script[type="application/ld+json"]').length > 0;
  const hasCanonical = $("link").filter((_, e) => ($(e).attr("rel") || "").toLowerCase().split(/\s+/).includes("canonical")).length > 0;
  const hasLang = !!clean($("html").attr("lang"));
  const hasViewport = meta("viewport") !== null;
  const hasTwitter = meta("twitter:card") !== null;

  // Read the visible text last, after removing code and hidden blocks.
  $("script, style, noscript, svg, template").remove();
  const text = clean($("body").text());
  const wordCount = (text.match(/\b[\w'-]+\b/g) || []).length;
  const pageKb = Math.round(bytes / 1024);
  const https = finalUrl.startsWith("https://");
  const noindex = /noindex/.test(robotsMeta);

  // c(category, label, weight, status, "what we found", "how to fix")
  const c = (category, label, weight, state, found, tip) => ({ category, label, weight, status: state, found, tip });
  const raw = [
    // On-page SEO (27)
    c("On-page SEO", "Title tag", 10, range(title.length, 30, 60, 10, 80),
      title ? `Title is ${title.length} characters ("${title.slice(0, 50)}").` : "No title tag found.",
      "Keep the title between 30 and 60 characters so it is not cut off in Google."),
    c("On-page SEO", "Meta description", 10, range(desc.length, 70, 160, 30, 200),
      desc ? `Description is ${desc.length} characters.` : "No meta description found.",
      "Add a meta description of 70-160 characters that makes people want to click."),
    c("On-page SEO", "H1 heading", 5, h1s.length === 1 ? "pass" : h1s.length > 1 ? "warn" : "fail",
      h1s.length ? `${h1s.length} H1 headings found.` : "No H1 heading found.",
      "Use exactly one H1 that describes the page."),
    c("On-page SEO", "Sub-headings (H2)", 2, h2Count >= 1 ? "pass" : "warn", "No H2 sub-headings found.",
      "Break your content into sections with H2 headings."),

    // Content and links (18)
    c("Content and links", "Content length", 7, wordCount >= 300 ? "pass" : wordCount >= 100 ? "warn" : "fail",
      `Only about ${wordCount} words of text found.`,
      "Aim for 300+ words of useful text. If your site loads text with JavaScript, this may read low."),
    c("Content and links", "Image alt text", 8, imgs.length === 0 || noAlt === 0 ? "pass" : noAlt / imgs.length <= 0.2 ? "warn" : "fail",
      `${noAlt} of ${imgs.length} images are missing alt text.`,
      "Add short descriptive alt text to every image."),
    c("Content and links", "Internal links", 3, internal >= 3 ? "pass" : "warn", `Only ${internal} internal links found.`,
      "Link to your other important pages so visitors and Google can reach them."),

    // Technical SEO (41)
    c("Technical SEO", "Page status", 4, status >= 200 && status < 300 ? "pass" : "fail", `The page returned status ${status}.`,
      "Fix the error so search engines can load and index the page."),
    c("Technical SEO", "HTTPS", 7, https ? "pass" : "fail", "The page is not served over HTTPS.",
      "Install an SSL certificate and redirect all traffic to HTTPS."),
    c("Technical SEO", "Indexable by Google", 7, noindex ? "fail" : "pass", "A noindex tag is hiding this page from Google.",
      "Remove the noindex tag if you want this page to get search traffic."),
    c("Technical SEO", "Canonical tag", 3, hasCanonical ? "pass" : "warn", "No canonical tag found.",
      "Add a canonical link to avoid duplicate-content issues."),
    c("Technical SEO", "Language attribute", 2, hasLang ? "pass" : "warn", "No language set on the <html> tag.",
      'Add a lang attribute, for example <html lang="en">.'),
    c("Technical SEO", "robots.txt", 2, robots ? "pass" : "warn", "No robots.txt file found.",
      "Add a robots.txt so search engines know what to crawl."),
    c("Technical SEO", "sitemap.xml", 3, sitemap ? "pass" : "warn", "No sitemap.xml found.",
      "Add /sitemap.xml and submit it in Google Search Console."),
    c("Technical SEO", "Mobile viewport", 5, hasViewport ? "pass" : "fail", "No mobile viewport tag found.",
      'Add <meta name="viewport" content="width=device-width, initial-scale=1">.'),
    c("Technical SEO", "Response time", 5, ms < 800 ? "pass" : ms < 2000 ? "warn" : "fail", `The page took ${ms} ms to respond.`,
      "Use caching, a CDN and a faster host to respond in under 800 ms."),
    c("Technical SEO", "Page size", 2, pageKb < 150 ? "pass" : pageKb < 400 ? "warn" : "fail", `The HTML is ${pageKb} KB.`,
      "Reduce inline code and unused markup to keep the page light."),
    c("Technical SEO", "Favicon", 1, linkHas("icon") ? "pass" : "warn", "No favicon found.",
      "Add a favicon so your site looks trustworthy in tabs and results."),

    // Rich results (14)
    c("Rich results", "Structured data", 6, hasSchema ? "pass" : "fail", "No structured data (schema) found.",
      "Add JSON-LD schema (Organization, LocalBusiness, Article, Product, etc.)."),
    c("Rich results", "Open Graph tags", 6, ogCount === 3 ? "pass" : ogCount > 0 ? "warn" : "fail",
      ogCount ? "Some Open Graph tags are missing." : "No Open Graph tags found.",
      "Add og:title, og:description and og:image so links look good when shared."),
    c("Rich results", "Twitter card", 2, hasTwitter ? "pass" : "fail", "No Twitter card tag found.",
      'Add <meta name="twitter:card" content="summary_large_image">.'),
  ];

  // gain = points the score goes up if this is fixed. impact: high 6+, medium 3-5, low under 3.
  const checks = raw.map((x) => {
    const gain = x.status === "pass" ? 0 : Math.max(1, Math.round(x.weight * (x.status === "warn" ? 0.5 : 1)));
    return { ...x, gain, impact: gain >= 6 ? "high" : gain >= 3 ? "medium" : "low" };
  });

  const earned = (list) => list.reduce((s, x) => s + x.weight * (x.status === "pass" ? 1 : x.status === "warn" ? 0.5 : 0), 0);
  const total = (list) => list.reduce((s, x) => s + x.weight, 0);
  const pct = (list) => Math.round((earned(list) / total(list)) * 100);
  const score = pct(checks);
  const count = (st) => checks.filter((x) => x.status === st).length;

  return {
    score,
    grade: grade(score),
    band: band(score),
    loadMs: ms,
    categories: CATEGORIES.map((name) => ({ name, score: pct(checks.filter((x) => x.category === name)) })),
    counts: { pass: count("pass"), warn: count("warn"), fail: count("fail") },
    checks,
    keywords: keywords(text),
    snapshot: {
      title, description: desc, h1: h1Text, wordCount, images: imgs.length, imagesMissingAlt: noAlt,
      internalLinks: internal, externalLinks: external, h2Count, pageKb,
    },
  };
}