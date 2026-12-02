import { useState } from "react";

export default function ContactForm() {
  const empty = { name: "", email: "", service: "Web development", message: "" };
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ type: "", text: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setStatus({ type: "", text: "Sending…" });
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setStatus({ type: "ok", text: "Message sent. We reply within 24 hours." });
      setForm(empty);
    } catch (err) {
      setStatus({ type: "err", text: err.message || "Could not send your message." });
    }
  }

  return (
    <section className="band">
      <div className="wrap contact">
        <div>
          <h2>Let's build your website</h2>
          <p className="sub">Tell us what you need and we will reply within 24 hours.</p>
          <p className="sub"><b>Email:</b> hello@tryo.com<br /><b>Phone:</b> +91 00000 00000</p>
        </div>
        <form className="form" onSubmit={submit}>
          <label>Your name<input value={form.name} onChange={set("name")} required /></label>
          <label>Email address<input type="email" value={form.email} onChange={set("email")} required /></label>
          <label>Service
            <select value={form.service} onChange={set("service")}>
              <option>Web development</option><option>Next.js website</option><option>Full stack (MERN / PERN)</option><option>SEO</option>
            </select>
          </label>
          <label>Tell us about your project<textarea rows="4" value={form.message} onChange={set("message")} required /></label>
          <button className="btn" type="submit">Send message</button>
          {status.text && <p className={`msg ${status.type}`} role="status">{status.text}</p>}
        </form>
      </div>
    </section>
  );
}
