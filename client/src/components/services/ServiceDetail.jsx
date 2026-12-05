import Reveal from "../common/Reveal.jsx";
import { serviceDetails } from "../../data.js";
import { Link } from "react-router-dom";

export default function ServiceDetail() {
  return (
    <section className="sec wrap">
      {serviceDetails.map((s, i) => (
        <Reveal key={s.title}>
          <article className={`sdetail ${i % 2 ? "flip" : ""} ${s.hot ? "hot" : ""}`}>
            <div className="sd-main">
              <span className="badge">{s.badge}</span>
              <h2>{s.title}</h2>
              <p className="sub">{s.tagline}</p>
              <p className="best"><b>Best for:</b> {s.bestFor}</p>
              <div className="chips">{s.tech.map((t) => <span key={t}>{t}</span>)}</div>
              <Link className="btn sm" to="/contact">Ask about this</Link>
            </div>
            <ul className="ticks">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </article>
        </Reveal>
      ))}
    </section>
  );
}