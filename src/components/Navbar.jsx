import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { site } from "../data/siteData.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onDocClick = (e) => {
      const menu = document.getElementById("menu");
      const hamburger = document.getElementById("hamburger");
      if (menu && hamburger && !menu.contains(e.target) && !hamburger.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [open]);

  return (
    <nav className={scrolled ? "scrolled" : ""}>
      <Link to="/" className="logo" aria-label="Go to home">
        {site.firstName} <span>{site.lastName}</span>
      </Link>
      <button
        className="hamburger"
        id="hamburger"
        aria-label="Toggle navigation"
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen((v) => !v)}
        type="button"
      >
        {open ? "✕" : "☰"}
      </button>
      <div className={`menu${open ? " active" : ""}`} id="menu">
        {site.navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/"}
            className={({ isActive }) => (isActive ? "active" : "")}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
