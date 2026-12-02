import Head from "../common/Head.jsx";
import PlanCard from "./PlanCard.jsx";
import { plans } from "../../data.js";

export default function PlansSection() {
  return (
    <section className="sec wrap">
      <Head kicker="Plans" title="Simple pricing" />
      <div className="grid three">{plans.map((p) => <PlanCard key={p.name} {...p} />)}</div>
    </section>
  );
}
