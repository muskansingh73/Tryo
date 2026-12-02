import Head from "../common/Head.jsx";
import Reveal from "../common/Reveal.jsx";
import { testimonials } from "../../data.js";

export default function Testimonials() {
  return (
    <section className="sec wrap">
      <Head kicker="Testimonials" title="What clients say" center />
      <div className="grid three">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 80}>
            <figure className="quote">
              <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
              <blockquote>“{t.quote}”</blockquote>
              <figcaption>
                <span className="avatar" aria-hidden="true">{t.name[0]}</span>
                <span><b>{t.name}</b><small>{t.role}</small></span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
