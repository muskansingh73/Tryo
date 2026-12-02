import Head from "../common/Head.jsx";
import Reveal from "../common/Reveal.jsx";
import { process } from "../../data.js";

export default function Process() {
  return (
    <section className="band">
      <div className="wrap">
        <Head kicker="How we work" title="From first call to first page on Google" center />
        <ol className="steps">
          {process.map((s, i) => (
            <li key={s.n}>
              <Reveal delay={i * 80}>
                <span className="num">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
