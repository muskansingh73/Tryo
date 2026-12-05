import Head from "../common/Head.jsx";
import { timeline } from "../../data.js";

export default function Timeline() {
  return (
    <section className="sec wrap narrow">
      <Head kicker="Our journey" title="How Tryo grew" center />
      <ol className="timeline">
        {timeline.map((t) => (
          <li key={t.year}>
            <span className="year">{t.year}</span>
            <div><h3>{t.title}</h3><p>{t.text}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}