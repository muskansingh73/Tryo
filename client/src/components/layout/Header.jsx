import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { navLinks } from "../../data.js";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="nav-in">
        <Link to="/" className="logo">tryo<span>.</span></Link>
        <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? "✕" : "☰"}</button>
        <nav className={`links ${open ? "open" : ""}`} onClick={() => setOpen(false)}>
          {navLinks.map(([to, label]) => <NavLink key={to} to={to} end={to === "/"}>{label}</NavLink>)}
          <Link className="btn sm" to="/contact">Get a quote</Link>
        </nav>
      </div>
    </header>
  );
}
