import Head from "../common/Head.jsx";
import { aboutValues } from "../../data.js";

export default function Values() {
  return (
    <section className="sec wrap">
      <Head kicker="What we stand for" title="Our values" />
      <div className="grid three">
        {aboutValues.map(([t, x]) => <article key={t} className="card"><h3>{t}</h3><p>{x}</p></article>)}
      </div>
    </section>
  );
}