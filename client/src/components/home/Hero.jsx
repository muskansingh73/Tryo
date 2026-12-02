import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-in">
        <div>
          <span className="pill"><i /> Web development and SEO agency</span>
          <h1>Websites that win clients and <em>rank on Google.</em></h1>
          <p className="lead">We build fast React and Next.js websites, then get them found with SEO. One team, one goal: more customers for your business.</p>
          <div className="row">
            <Link className="btn" to="/contact">Start your project</Link>
            <Link className="btn light" to="/seo-checker">Free SEO check</Link>
          </div>
          <p className="trust">★★★★★ <span>Trusted by 50+ growing businesses</span></p>
        </div>
        <div className="hero-img">
          {/* To use a real photo instead, put hero.jpg in public/images and change the src. */}
          <img src="/images/hero.svg" alt="Website on a laptop with an SEO score of 92 and a number one Google rank" width="560" height="470" />
          <span className="chip c1">⚡ Loads in 1.2s</span>
          <span className="chip c2">★ Page 1 on Google</span>
        </div>
      </div>
    </section>
  );
}
