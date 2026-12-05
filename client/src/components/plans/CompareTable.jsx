import Head from "../common/Head.jsx";
import { compareRows } from "../../data.js";

const cell = (v) => v === true ? <span className="yes" aria-label="Included">✓</span> : v === false ? <span className="no" aria-label="Not included">—</span> : v;

export default function CompareTable() {
  return (
    <section className="sec wrap">
      <Head kicker="Compare" title="See what is in each plan" center />
      <div className="table-wrap">
        <table className="compare">
          <thead><tr><th>Feature</th><th>Starter</th><th className="hl">Business</th><th>Growth</th></tr></thead>
          <tbody>
            {compareRows.map(([label, ...vals]) => (
              <tr key={label}><th scope="row">{label}</th>{vals.map((v, i) => <td key={i} className={i === 1 ? "hl" : ""}>{cell(v)}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}