import { useState } from "react";
import SeoLeadForm from "./SeoLeadForm.jsx";

const BANDS = [
  { name: "Poor", from: 0, to: 50, color: "#ff5c7a" },
  { name: "Fair", from: 50, to: 70, color: "#f5a623" },
  { name: "Good", from: 70, to: 85, color: "#7bd88f" },
  { name: "Excellent", from: 85, to: 100, color: "#2bc48a" },
];
const IMPACT = { high: "High impact", medium: "Medium impact", low: "Low impact" };
const colorOf = (n) => (BANDS.find((b) => n < b.to) || BANDS[3]).color;

export default function SeoResult({ data: d, onRecheck }) {
  const [copied, setCopied] = useState(false);
  const s = d.snapshot;
  const color = colorOf(d.score);

  const fixes = d.checks.filter((c) => c.status !== "pass")
    .sort((a, b) => b.gain - a.gain || (b.status === "fail") - (a.status === "fail"));
  const working = d.checks.filter((c) => c.status === "pass");

  async function copy() {
    const lines = [`SEO report for ${d.url}`, `Score: ${d.score}/100 (grade ${d.grade})`, "",
      ...fixes.map((c) => `- ${c.label} (+${c.gain} points, ${c.impact} impact): ${c.found} ${c.tip}`)];
    try { await navigator.clipboard.writeText(lines.join("\n")); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked */ }
  }

  return (
    <div className="seo-result">
      <div className="audit">
        <p className="audit-label">SEO score for {d.url}</p>
        <div className="audit-main">
          <b className="audit-num" style={{ color }}>{d.score}</b>
          <span className="grade-pill" style={{ background: color }}>Grade {d.grade}</span>
        </div>

        <div className="meter" role="img" aria-label={`Score ${d.score} out of 100, rated ${d.band}`}>
          {BANDS.map((b) => {
            const fill = Math.max(0, Math.min(1, (d.score - b.from) / (b.to - b.from)));
            return <div key={b.name} className="seg" style={{ flex: b.to - b.from }}><i style={{ width: `${fill * 100}%`, background: b.color }} /></div>;
          })}
        </div>
        <div className="meter-labels" aria-hidden="true">
          {BANDS.map((b) => <span key={b.name} style={{ flex: b.to - b.from }}>{b.name}</span>)}
        </div>

        <p className="audit-fix">
          {fixes.length
            ? <>Fixing the {fixes.length} issue{fixes.length > 1 ? "s" : ""} below could take you to <b>100</b>.</>
            : <>Nothing left to fix. Great work!</>}
        </p>
        <p className="audit-stats">The page loaded in {d.loadMs} ms and has about {s.wordCount} words and {s.images} images.</p>
        <div className="audit-actions">
          <button className="btn light sm" onClick={copy}>{copied ? "Copied!" : "Copy report"}</button>
          <button className="btn light sm" onClick={onRecheck}>Check again</button>
        </div>
      </div>

      <div className="cat-cards">
        {d.categories.map((c) => (
          <div key={c.name} className="cat-card">
            <span>{c.name}</span>
            <b style={{ color: colorOf(c.score) }}>{c.score}</b>
            <div className="bar"><i style={{ width: `${c.score}%`, background: colorOf(c.score) }} /></div>
          </div>
        ))}
      </div>

      {fixes.length > 0 && (
        <section>
          <h3 className="sec-title">What to fix, in order</h3>
          <ul className="fixes">
            {fixes.map((c) => (
              <li key={c.label} className={`fix ${c.impact}`}>
                <div className="fx-body">
                  <div className="fx-top"><b>{c.label}</b><span className={`impact ${c.impact}`}>{IMPACT[c.impact]}</span></div>
                  <p className="found">{c.found}</p>
                  <p className="tipline"><span aria-hidden="true">💡</span><mark>{c.tip}</mark></p>
                </div>
                <div className="pts"><b>+{c.gain}</b><span>points</span></div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {working.length > 0 && (
        <section>
          <h3 className="sec-title">Already working</h3>
          <ul className="working">{working.map((c) => <li key={c.label}>✓ {c.label}</li>)}</ul>
        </section>
      )}

      <div className="two-col">
        <section className="snap">
          <h3>Page snapshot</h3>
          <dl>
            <div><dt>Title</dt><dd>{s.title || <i>Missing</i>}</dd></div>
            <div><dt>Description</dt><dd>{s.description || <i>Missing</i>}</dd></div>
            <div><dt>Main heading</dt><dd>{s.h1 || <i>Missing</i>}</dd></div>
          </dl>
          <ul className="mini-stats">
            <li><b>{s.wordCount}</b><span>words</span></li>
            <li><b>{s.images}</b><span>images</span></li>
            <li><b>{s.internalLinks}</b><span>internal links</span></li>
            <li><b>{s.externalLinks}</b><span>external links</span></li>
            <li><b>{s.pageKb} KB</b><span>HTML size</span></li>
            <li><b>{d.loadMs} ms</b><span>response</span></li>
          </ul>
        </section>
        <section className="snap">
          <h3>Top keywords on this page</h3>
          {d.keywords.length ? (
            <ul className="kw">{d.keywords.map((k) => <li key={k.word}>{k.word}<b>{k.count}</b></li>)}</ul>
          ) : <p className="sub">No readable text found. If your site loads content with JavaScript, we may not see it.</p>}
          <p className="note">These are the words you use most. Make sure they match what customers search for.</p>
        </section>
      </div>

      <SeoLeadForm url={d.url} score={d.score} />
      <p className="note">This reads the HTML your server returns. Sites that build content only with JavaScript may score lower here.</p>
    </div>
  );
}