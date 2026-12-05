import Head from "../common/Head.jsx";
import { seoChecks } from "../../data.js";

export default function SeoChecklist() {
  return (
    <section className="sec wrap">
      <Head kicker="What we check" title="Six basics that decide your ranking" center />
      <div className="grid three">
        {seoChecks.map((c) => (
          <article key={c.title} className="card mini">
            <span className="icon" aria-hidden="true">{c.icon}</span>
            <div><h3>{c.title}</h3><p>{c.text}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}