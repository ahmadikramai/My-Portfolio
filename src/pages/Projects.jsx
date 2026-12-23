import { useEffect } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data/siteData.js";

function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description);
  }, [title, description]);
}

export default function Projects() {
  usePageMeta(
    "Projects | Muhammad Ahmad",
    "Portfolio of Muhammad Ahmad — E-commerce platform, SEO analytics dashboard and portfolio website built with Laravel, Angular and modern web technologies."
  );

  return (
    <>
      <header className="page-header">
        <div className="section-title">Portfolio</div>
        <h1>My Projects</h1>
        <p>A selection of projects I&apos;ve built — showcasing my skills in Laravel, Angular, and modern web development.</p>
      </header>

      <section id="projects" className="section">
        <div className="projects">
          {projects.map((p) => (
            <div className="card" key={p.title}>
              <div className="icon"><i className={p.icon} aria-hidden="true"></i></div>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="tech-stack">
                {p.tech.map((t) => <span key={t}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
        <div className="hero-buttons" style={{ justifyContent: "center", marginTop: "40px" }}>
          <Link to="/services" className="btn-primary">Explore Services</Link>
          <Link to="/contact" className="btn-secondary">Start a Project</Link>
        </div>
      </section>
    </>
  );
}
