import { Link } from "react-router-dom";

export default function PlanCard({ name, price, items, hot }) {
  return (
    <article className={`plan ${hot ? "hot" : ""}`}>
      {hot && <span className="ribbon">Most popular</span>}
      <h3>{name}</h3>
      <div className="price">{price}</div>
      <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
      <Link className={`btn ${hot ? "" : "light"}`} to="/contact">Choose {name}</Link>
    </article>
  );
}
