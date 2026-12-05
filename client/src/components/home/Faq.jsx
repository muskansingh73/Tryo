import { useState } from "react";
import Head from "../common/Head.jsx";
import { faqs } from "../../data.js";

export default function Faq({ items = faqs, title = "Questions we hear often" }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="sec wrap narrow">
      <Head kicker="FAQ" title={title} center />
      <div className="faq">
        {items.map((f, i) => (
          <div key={f.q} className={`faq-item ${open === i ? "open" : ""}`}>
            <h3>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                {f.q}<span aria-hidden="true">{open === i ? "−" : "+"}</span>
              </button>
            </h3>
            {open === i && <p>{f.a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}