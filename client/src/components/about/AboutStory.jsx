const numbers = [
  { value: "5+", label: "Years of experience" },
  { value: "50+", label: "Projects delivered" },
  { value: "12", label: "Industries served" },
];

export default function AboutStory() {
  return (
    <section className="sec wrap story">
      <div>
        <span className="kicker">Our story</span>
        <h2>We started Tryo because good websites kept going unseen</h2>
        <p className="sub">Too many small businesses pay for a beautiful website that nobody finds. Tryo was created to fix that: we build the site and plan the SEO together, from the first sketch.</p>
        <p className="sub">Today we work with shops, clinics, firms and startups, using React, Next.js and the MERN stack, and we measure success in enquiries, not just page views.</p>
      </div>
      <div className="story-nums">
        {numbers.map((n) => <div key={n.label}><b>{n.value}</b><span>{n.label}</span></div>)}
      </div>
    </section>
  );
}