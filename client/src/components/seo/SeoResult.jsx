import { Link } from "react-router-dom";

export default function SeoResult({ data: d }) {
  const verdict = d.score >= 80 ? "Good" : d.score >= 50 ? "Needs work" : "Poor";
  return (
    <div className="result-box">
      <div className="ring" style={{ "--p": d.score }}><span>{d.score}</span></div>
      <div>
        <h3>{verdict}</h3>
        <p className="sub">{d.url}<br />Server response: {d.loadMs} ms</p>
      </div>
      <ul className="checks">
        {d.checks.map((c) => (
          <li key={c.label} className={c.pass ? "pass" : "fail"}>
            <b>{c.pass ? "✓" : "✗"} {c.label}</b>
            {!c.pass && <span>{c.tip}</span>}
          </li>
        ))}
      </ul>
      <p className="note">This checks the HTML your server returns. Sites that load content only with JavaScript may score lower.</p>
      <Link className="btn" to="/contact">Get these fixed by Tryo</Link>
    </div>
  );
}
