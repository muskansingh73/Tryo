import Head from "../common/Head.jsx";
import { addOns } from "../../data.js";

export default function AddOns() {
  return (
    <section className="band">
      <div className="wrap">
        <Head kicker="Extras" title="Add-ons you can mix in" />
        <div className="grid four">
          {addOns.map((a) => (
            <article key={a.title} className="addon">
              <h3>{a.title}</h3>
              <div className="price-sm">{a.price}</div>
              <p>{a.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}