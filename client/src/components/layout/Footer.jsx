import { Link } from "react-router-dom";
import { navLinks } from "../../data.js";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div><div className="logo">tryo<span>.</span></div><p>Website development and SEO services.</p></div>
        <nav>{navLinks.slice(1).map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</nav>
      </div>
      <div className="wrap copy">© {new Date().getFullYear()} Tryo. All rights reserved.</div>
    </footer>
  );
}
