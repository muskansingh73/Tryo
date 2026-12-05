import Head from "../common/Head.jsx";
import { team } from "../../data.js";

export default function Team() {
  return (
    <section className="sec wrap">
      <Head kicker="The team" title="People behind your project" center />
      <div className="grid three">
        {team.map((m) => (
          <article key={m.name} className="member">
            <span className="avatar big" aria-hidden="true">{m.name[0]}</span>
            <h3>{m.name}</h3>
            <span className="tag">{m.role}</span>
            <p>{m.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}