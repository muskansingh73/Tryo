import { contactInfo, contactSteps } from "../../data.js";

export default function ContactInfo() {
  return (
    <aside className="cinfo">
      <h2>Get in touch</h2>
      <p className="sub">Prefer to talk first? Reach us any of these ways.</p>
      <ul className="info-list">
        {contactInfo.map((c) => (
          <li key={c.title}>
            <span className="icon" aria-hidden="true">{c.icon}</span>
            <span><small>{c.title}</small><b>{c.text}</b></span>
          </li>
        ))}
      </ul>
      <h3>What happens next</h3>
      <ol className="next">
        {contactSteps.map(([n, t, x]) => (
          <li key={n}><span className="num-dot">{n}</span><span><b>{t}</b><small>{x}</small></span></li>
        ))}
      </ol>
    </aside>
  );
}