import dns from "node:dns/promises";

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
      const html = (await res.text()).slice(0, 500000);
      return { html, ms: Date.now() - t0, finalUrl: u.href };
    } catch (e) {
      throw new Error(e.name === "AbortError" ? "The website took too long to respond." : "We could not reach that website.");
    } finally { clearTimeout(timer); }
  }
  throw new Error("Too many redirects.");
}

export function analyse({ html, ms, finalUrl }) {
  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || "").trim();
  const descTag = html.match(/<meta[^>]+name=["']description["'][^>]*>/i)?.[0] || "";
  const desc = (descTag.match(/content=["']([^"']*)["']/i)?.[1] || "").trim();
  const h1s = (html.match(/<h1[\s>]/gi) || []).length;
  const imgs = html.match(/<img\b[^>]*>/gi) || [];
  const noAlt = imgs.filter((t) => !/\balt=/i.test(t)).length;

  const checks = [
    { label: "Secure connection (HTTPS)", weight: 15, pass: finalUrl.startsWith("https://"), tip: "Install an SSL certificate and redirect all traffic to HTTPS." },
    { label: "Page title (10-60 characters)", weight: 15, pass: title.length >= 10 && title.length <= 60, tip: title ? `Your title is ${title.length} characters. Aim for 10-60 with your main keyword.` : "Add a clear <title> that includes your main keyword." },
    { label: "Meta description (50-160 characters)", weight: 15, pass: desc.length >= 50 && desc.length <= 160, tip: "Write a meta description that sells the click, 50-160 characters long." },
    { label: "Exactly one H1 heading", weight: 10, pass: h1s === 1, tip: h1s === 0 ? "Add one H1 heading describing the page." : "Use only one H1 per page." },
    { label: "Mobile viewport tag", weight: 15, pass: /<meta[^>]+name=["']viewport["']/i.test(html), tip: "Add <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">." },
    { label: "Images have alt text", weight: 10, pass: noAlt === 0, tip: `${noAlt} image(s) are missing alt text. Describe each image briefly.` },
    { label: "Canonical link", weight: 5, pass: /<link[^>]+rel=["']canonical["']/i.test(html), tip: "Add a canonical link to avoid duplicate-content issues." },
    { label: "Fast server response (under 2s)", weight: 10, pass: ms < 2000, tip: `The page took ${ms} ms. Use caching, a CDN and smaller files.` },
    { label: "Language set on <html>", weight: 5, pass: /<html[^>]+lang=/i.test(html), tip: "Add a lang attribute, for example <html lang=\"en\">." },
  ];
  const score = checks.reduce((s, c) => s + (c.pass ? c.weight : 0), 0);
  return { score, loadMs: ms, checks };
}
