import { Link } from "react-router-dom";

export default function CtaBanner() {
  return (
    <section className="sec wrap">
      <div className="cta">
        <div>
          <h2>Ready to get more customers online?</h2>
          <p>Tell us about your business and get a free plan within 24 hours.</p>
        </div>
        <div className="row">
          <Link className="btn light" to="/contact">Get a free quote</Link>
          <Link className="btn ghost" to="/seo-checker">Check my SEO</Link>
        </div>
      </div>
    </section>
  );
}
