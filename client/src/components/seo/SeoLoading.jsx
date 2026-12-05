import { useEffect, useState } from "react";

const steps = ["Opening your page", "Reading title, headings and content", "Checking robots.txt and sitemap", "Testing mobile and speed signals", "Calculating your score"];

export default function SeoLoading() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => Math.min(x + 1, steps.length - 1)), 1100);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="seo-loading" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <ul>
        {steps.map((s, n) => <li key={s} className={n < i ? "done" : n === i ? "now" : ""}>{n < i ? "✓" : n === i ? "…" : "·"} {s}</li>)}
      </ul>
    </div>
  );
}