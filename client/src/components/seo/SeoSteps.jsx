import { seoSteps } from "../../data.js";

export default function SeoSteps() {
  return (
    <ol className="seo-steps">
      {seoSteps.map((s, i) => <li key={s}><span className="num-dot">{i + 1}</span>{s}</li>)}
    </ol>
  );
}