export default function ServiceCard({ badge, title, text, hot }) {
  return (
    <article className={`card ${hot ? "hot" : ""}`}>
      <span className="badge">{badge}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}
