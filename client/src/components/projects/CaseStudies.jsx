import { useState } from "react";
import { projectsFull, projectFilters } from "../../data.js";

export default function CaseStudies() {
  const [f, setF] = useState("All");
  const list = projectsFull.filter((p) => f === "All" || p.category === f);
  return (
    <section className="sec wrap">
      <div className="filters" role="tablist" aria-label="Filter projects">
        {projectFilters.map((x) => (
          <button key={x} role="tab" aria-selected={f === x} className={f === x ? "on" : ""} onClick={() => setF(x)}>{x}</button>
        ))}
      </div>
      <div className="cases">
        {list.map((p) => (
          <article key={p.title} className="case">
            <header>
              <span className="tag">{p.category}</span>
              <h2>{p.title}</h2>
              <small>{p.client}</small>
            </header>
            <dl>
              <div><dt>Problem</dt><dd>{p.problem}</dd></div>
              <div><dt>Solution</dt><dd>{p.solution}</dd></div>
            </dl>
            <ul className="metrics">
              {p.results.map(([v, l]) => <li key={l}><b>{v}</b><span>{l}</span></li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}