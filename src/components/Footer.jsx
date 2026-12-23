import { Link } from "react-router-dom";
import { site } from "../data/siteData.js";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <h2 style={{ color: "#38bdf8" }}>
            {site.firstName} <span style={{ color: "#fff" }}>{site.lastName}</span>
          </h2>
          <p>{site.tagline}</p>
        </div>
        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h3>Services</h3>
          <Link to="/services">Laravel Development</Link>
          <Link to="/services">Angular Development</Link>
          <Link to="/services">Full Stack Web Dev</Link>
          <Link to="/services">SEO Backlinks</Link>
          <Link to="/services">SEO Optimization</Link>
        </div>
        <div className="footer-social">
          <h3>Follow Me</h3>
          {site.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
              <i className={s.footerIcon} aria-hidden="true"></i> {s.label}
            </a>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        &copy; {year} {site.name}. All Rights Reserved. | {site.title}
      </div>
    </footer>
  );
}
