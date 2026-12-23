import { useEffect } from "react";
import { Link } from "react-router-dom";
import { skillCategories, toolTags } from "../data/siteData.js";

function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description);
  }, [title, description]);
}

function useSkillBars() {
  useEffect(() => {
    const section = document.getElementById("skills");
    if (!section) return undefined;
    let animated = false;
    const animate = () => {
      section.querySelectorAll(".skill-bar .fill").forEach((fill) => {
        const width = fill.getAttribute("data-width");
        fill.style.width = width + "%";
      });
    };
    const check = () => {
      if (animated) return;
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        animate();
        animated = true;
      }
    };
    window.addEventListener("scroll", check, { passive: true });
    const t = setTimeout(check, 200);
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", check);
    };
  }, []);
}

export default function Skills() {
  usePageMeta(
    "Skills | Muhammad Ahmad",
    "Technical skills and proficiency of Muhammad Ahmad — Laravel, PHP, Angular, JavaScript, MySQL, REST APIs, SEO backlinks and more."
  );
  useSkillBars();

  const backend = skillCategories.find((c) => c.heading === "Backend Development");
  const seo = skillCategories.find((c) => c.heading === "SEO & Marketing");
  const frontend = skillCategories.find((c) => c.heading === "Frontend Development");

  return (
    <>
      <header className="page-header">
        <div className="section-title">My Expertise</div>
        <h1>Skills &amp; Proficiency</h1>
        <p>Technologies, frameworks, and tools I work with to deliver high-quality results.</p>
      </header>

      <section id="skills" className="section">
        <div className="skills-container">
          <div className="skill-category">
            <h3><i className={backend.icon} style={{ marginRight: "10px" }} aria-hidden="true"></i> {backend.heading}</h3>
            {backend.skills.map((sk) => (
              <div className="skill-item" key={sk.name}>
                <div className="skill-name"><span>{sk.name}</span><span>{sk.value}%</span></div>
                <div className="skill-bar"><div className="fill" data-width={sk.value}></div></div>
              </div>
            ))}

            <h3 style={{ marginTop: "25px" }}><i className={seo.icon} style={{ marginRight: "10px" }} aria-hidden="true"></i> {seo.heading}</h3>
            {seo.skills.map((sk) => (
              <div className="skill-item" key={sk.name}>
                <div className="skill-name"><span>{sk.name}</span><span>{sk.value}%</span></div>
                <div className="skill-bar"><div className="fill" data-width={sk.value}></div></div>
              </div>
            ))}
          </div>

          <div className="skill-category">
            <h3><i className={frontend.icon} style={{ marginRight: "10px" }} aria-hidden="true"></i> {frontend.heading}</h3>
            {frontend.skills.map((sk) => (
              <div className="skill-item" key={sk.name}>
                <div className="skill-name"><span>{sk.name}</span><span>{sk.value}%</span></div>
                <div className="skill-bar"><div className="fill" data-width={sk.value}></div></div>
              </div>
            ))}

            <h3 style={{ marginTop: "25px" }}><i className="fas fa-tools" style={{ marginRight: "10px" }} aria-hidden="true"></i> Tools &amp; Others</h3>
            <div className="skill-tags">
              {toolTags.map((t) => <span key={t}>{t}</span>)}
            </div>
          </div>
        </div>
        <div className="hero-buttons" style={{ justifyContent: "center", marginTop: "40px" }}>
          <Link to="/projects" className="btn-primary">See My Work</Link>
          <Link to="/contact" className="btn-secondary">Let&apos;s Work Together</Link>
        </div>
      </section>
    </>
  );
}
