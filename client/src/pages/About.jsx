import PageBanner from "../components/common/PageBanner.jsx";
import { aboutValues } from "../data.js";

export default function About() {
  return (
    <>
      <PageBanner kicker="About us" title="A small team that builds and ranks websites" intro="Tryo combines web development and SEO, so your site is built to be found from day one." />
      <section className="sec wrap grid three">
        {aboutValues.map(([t, x]) => <article key={t} className="card"><h3>{t}</h3><p>{x}</p></article>)}
      </section>
    </>
  );
}
