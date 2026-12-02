import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import Contact from "./models/Contact.js";
import SeoCheck from "./models/SeoCheck.js";
import { safeFetch, analyse } from "./seo.js";

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN }));
app.use(express.json({ limit: "20kb" }));

app.post("/api/contact", async (req, res) => {
  const { name, email, service, message } = req.body || {};
  if (!name || !email || !message) return res.status(400).json({ error: "Name, email and message are required." });
  if (!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ error: "Enter a valid email address." });
  try {
    await Contact.create({ name, email, service, message });
    res.status(201).json({ ok: true });
  } catch {
    res.status(500).json({ error: "Could not send your message. Try again." });
  }
});

app.post("/api/seo-check", async (req, res) => {
  let raw = String(req.body?.url || "").trim();
  if (!raw) return res.status(400).json({ error: "Enter your website link." });
  if (!/^https?:\/\//i.test(raw)) raw = "https://" + raw;
  try { new URL(raw); } catch { return res.status(400).json({ error: "That link does not look valid." }); }
  try {
    const page = await safeFetch(raw);
    const result = analyse(page);
    SeoCheck.create({ url: page.finalUrl, score: result.score }).catch(() => {});
    res.json({ url: page.finalUrl, ...result });
  } catch (e) {
    res.status(422).json({ error: e.message });
  }
});

mongoose.connect(process.env.MONGO_URI).then(() => {
  app.listen(process.env.PORT || 5000, () => console.log("API running"));
}).catch((e) => { console.error("MongoDB connection failed:", e.message); process.exit(1); });
