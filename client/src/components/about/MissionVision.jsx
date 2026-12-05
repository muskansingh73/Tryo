import { mission } from "../../data.js";

export default function MissionVision() {
  return (
    <section className="band">
      <div className="wrap grid two">
        {mission.map((m) => (
          <article key={m.title} className="mv">
            <span className="icon" aria-hidden="true">{m.icon}</span>
            <h3>{m.title}</h3>
            <p>{m.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}