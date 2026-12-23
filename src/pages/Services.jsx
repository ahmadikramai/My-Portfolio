import { useEffect } from "react";
import { Link } from "react-router-dom";
import { services } from "../data/siteData.js";

function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description);
  }, [title, description]);
}

export default function Services() {
  usePageMeta(
    "Services | Muhammad Ahmad",
    "Professional services by Muhammad Ahmad — Laravel development, Angular development, full stack web development, SEO backlinks and SEO optimization."
  );

  // Preserve the page's original card order (slightly different from home)
  const ordered = [
    services.find((s) => s.title === "Laravel Development"),
    services.find((s) => s.title === "Angular Development"),
    services.find((s) => s.title === "Full Stack Web Dev"),
    services.find((s) => s.title === "SEO Backlinks Service"),
    services.find((s) => s.title === "SEO Optimization"),
    services.find((s) => s.title === "Responsive Design"),
  ].filter(Boolean);

  return (
    <>
      <header className="page-header">
        <div className="section-title">What I Do</div>
        <h1>My Services</h1>
        <p>Professional solutions tailored to your business needs — from web development to SEO growth.</p>
      </header>

      <section id="services" className="section">
        <div className="services-grid">
          {ordered.map((s) => (
            <div className="service-card" key={s.title}>
              <i className={s.icon} aria-hidden="true"></i>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </div>
          ))}
        </div>
        <div className="hero-buttons" style={{ justifyContent: "center", marginTop: "40px" }}>
          <Link to="/projects" className="btn-primary">View My Work</Link>
          <Link to="/contact" className="btn-secondary">Get a Quote</Link>
        </div>
      </section>
    </>
  );
}
