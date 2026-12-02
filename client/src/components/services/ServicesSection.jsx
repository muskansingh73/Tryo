import Head from "../common/Head.jsx";
import ServiceCard from "./ServiceCard.jsx";
import { services } from "../../data.js";

export default function ServicesSection() {
  return (
    <section className="sec wrap">
      <Head kicker="Our services" title="Everything your business needs online" />
      <div className="grid four">{services.map((s) => <ServiceCard key={s.title} {...s} />)}</div>
    </section>
  );
}
