import Head from "../common/Head.jsx";
import Reveal from "../common/Reveal.jsx";
import { whyUs } from "../../data.js";

export default function WhyChooseUs() {
  return (
    <section className="sec wrap">
      <Head kicker="Why Tryo" title="One team for your website and your rankings" center>
        Most agencies build the site, then hand it to someone else for SEO. We do both, so nothing gets lost.
      </Head>
      <div className="grid three">
        {whyUs.map((w, i) => (
          <Reveal key={w.title} delay={i * 60}>
            <article className="card feature">
              <span className="icon" aria-hidden="true">{w.icon}</span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
