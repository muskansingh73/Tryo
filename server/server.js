import "dotenv/config";
import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import { safeFetch, analyse, probe } from "./seo.js";

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN }));
app.set("trust proxy", 1);
app.use(express.json({ limit: "20kb" }));

// ---------- email setup ----------
const port = Number(process.env.SMTP_PORT || 465);
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port,
  secure: port === 465, // true for 465, false for 587
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const oneLine = (s, max) => String(s ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);

// Simple in-memory rate limit per IP (stops spam and abuse).
function rateLimit(max) {
  const hits = new Map();
  setInterval(() => { const now = Date.now(); for (const [ip, t] of hits) if (t.every((x) => now - x > 60000)) hits.delete(ip); }, 60000).unref();
  return (req, res, next) => {
    const now = Date.now();
    const recent = (hits.get(req.ip) || []).filter((t) => now - t < 60000);
    if (recent.length >= max) return res.status(429).json({ error: "Too many requests. Please wait a minute and try again." });
    hits.set(req.ip, [...recent, now]);
    next();
  };
}

// ---------- contact form: sends an email, saves nothing ----------
app.post("/api/contact", rateLimit(5), async (req, res) => {
  const name = oneLine(req.body?.name, 100);
  const email = oneLine(req.body?.email, 150);
  const service = oneLine(req.body?.service, 60) || "Not specified";
  const message = String(req.body?.message ?? "").trim().slice(0, 3000);

  if (!name || !email || !message) return res.status(400).json({ error: "Name, email and message are required." });
  if (!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ error: "Enter a valid email address." });

  try {
    await transporter.sendMail({
      from: `"Tryo website" <${process.env.MAIL_FROM || process.env.SMTP_USER}>`,
      to: process.env.MAIL_TO,
      replyTo: { name, address: email }, // hit Reply in your inbox to answer the customer
      subject: `New enquiry from ${name} (${service})`,
      text: `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`,
      html: `<h2>New website enquiry</h2>
        <p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}<br><b>Service:</b> ${esc(service)}</p>
        <p><b>Message:</b></p><p>${esc(message).replace(/\n/g, "<br>")}</p>`,
    });
    res.status(201).json({ ok: true });
  } catch (e) {
    console.error("Email failed:", e.message);
    res.status(500).json({ error: "Could not send your message. Please try again." });
  }
});

// ---------- SEO checker ----------
app.post("/api/seo-check", rateLimit(10), async (req, res) => {
  let raw = String(req.body?.url || "").trim();
  if (!raw) return res.status(400).json({ error: "Enter your website link." });
  if (!/^https?:\/\//i.test(raw)) raw = "https://" + raw;
  try { new URL(raw); } catch { return res.status(400).json({ error: "That link does not look valid." }); }
  try {
    const page = await safeFetch(raw);
    const origin = new URL(page.finalUrl).origin;
    const [robots, sitemap] = await Promise.all([
      probe(origin + "/robots.txt", /user-agent|disallow|sitemap:/i),
      probe(origin + "/sitemap.xml", /<urlset|<sitemapindex|<loc>/i),
    ]);
    res.json({ url: page.finalUrl, ...analyse({ ...page, robots, sitemap }) });
  } catch (e) {
    res.status(422).json({ error: e.message });
  }
});

// ---------- start ----------
const missing = ["SMTP_HOST", "SMTP_USER", "SMTP_PASS", "MAIL_TO"].filter((k) => !process.env[k]);
if (missing.length) console.warn("Warning: missing in .env ->", missing.join(", "), "(contact form emails will fail)");
else transporter.verify().then(() => console.log("Email ready"), (e) => console.warn("Email login failed:", e.message));

app.listen(process.env.PORT || 5000, () => console.log("API running"));