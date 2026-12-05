import { useState } from "react";

// Sends the visitor's email to the existing /api/contact route so you can follow up.
export default function SeoLeadForm({ url, score }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });

  async function submit(e) {
    e.preventDefault();
    setStatus({ type: "", text: "Sending…" });
    try {
      const r = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "SEO checker lead", email, service: "SEO", message: `Wants help fixing SEO for ${url} (score ${score}/100).` }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setStatus({ type: "ok", text: "Thanks! We will email you a free action plan within 24 hours." });
      setEmail("");
    } catch (err) {
      setStatus({ type: "err", text: err.message || "Could not send. Try again." });
    }
  }

  return (
    <form className="lead" onSubmit={submit}>
      <div>
        <h3>Want us to fix these for you?</h3>
        <p>Get a free action plan for this website. No spam, just a clear list of fixes.</p>
      </div>
      <div className="seo-input">
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" aria-label="Your email" required />
        <button className="btn" type="submit">Send me the plan</button>
      </div>
      {status.text && <p className={`msg ${status.type}`} role="status">{status.text}</p>}
    </form>
  );
}