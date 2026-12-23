import { useEffect } from "react";
import { Link } from "react-router-dom";
import { education } from "../data/siteData.js";

function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description);
  }, [title, description]);
}

export default function Education() {
  usePageMeta(
    "Education | Muhammad Ahmad",
    "Academic background of Muhammad Ahmad — Bachelor in IT, Intermediate in Computer Science and Matriculation."
  );

  return (
    <>
      <header className="page-header">
        <div className="section-title">Education</div>
        <h1>My Academic Background</h1>
        <p>My educational journey that built the foundation for my career in technology.</p>
      </header>

      <section id="education" className="section">
        <div className="education-grid">
          {education.map((e) => (
            <div className="edu-card" key={e.title}>
              <div className="year">{e.year}</div>
              <h3>{e.title}</h3>
              <div className="institute">{e.institute}</div>
              <p>{e.description}</p>
            </div>
          ))}
        </div>
        <div className="hero-buttons" style={{ justifyContent: "center", marginTop: "40px" }}>
          <Link to="/skills" className="btn-primary">View My Skills</Link>
          <Link to="/contact" className="btn-secondary">Get In Touch</Link>
        </div>
      </section>
    </>
  );
}
