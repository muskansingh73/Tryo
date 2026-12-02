import { techStack } from "../../data.js";

export default function TechMarquee() {
  const items = [...techStack, ...techStack];
  return (
    <section className="marquee" aria-label="Technologies we use">
      <div className="track">
        {items.map((t, i) => <span key={i} aria-hidden={i >= techStack.length}>{t}</span>)}
      </div>
    </section>
  );
}
