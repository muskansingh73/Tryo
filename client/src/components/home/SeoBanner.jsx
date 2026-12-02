import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SeoBanner() {
  const [url, setUrl] = useState("");
  const nav = useNavigate();
  const go = (e) => {
    e.preventDefault();
    nav(url ? `/seo-checker?url=${encodeURIComponent(url)}` : "/seo-checker");
  };
  return (
    <section className="band">
      <div className="wrap">
        <form className="seo-card" onSubmit={go}>
          <div>
            <h2>How healthy is your website's SEO?</h2>
            <p className="sub">Paste your link and get a free score in seconds.</p>
          </div>
          <div className="seo-input">
            <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://yourwebsite.com" aria-label="Website link" />
            <button className="btn" type="submit">Check my SEO score</button>
          </div>
        </form>
      </div>
    </section>
  );
}
