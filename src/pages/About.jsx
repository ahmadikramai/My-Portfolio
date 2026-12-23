import { useEffect } from "react";
import { Link } from "react-router-dom";
import { site } from "../data/siteData.js";

function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description);
  }, [title, description]);
}

export default function About() {
  usePageMeta(
    "About Me | Muhammad Ahmad",
    "Learn more about Muhammad Ahmad — Laravel & Angular developer and SEO backlinks expert based in Pakistan."
  );

  return (
    <>
      <header className="page-header">
        <div className="section-title">About Me</div>
        <h1>Who I Am</h1>
        <p>Get to know me better — my background, expertise, and what drives me to build exceptional digital products.</p>
      </header>

      <section id="about" className="section">
        <div className="about-content">
          <div className="about-text">
            <p>
              I&apos;m <strong>{site.name}</strong>, a dedicated <strong>Laravel &amp; Angular Developer</strong> and{" "}
              <strong>SEO Backlinks Expert</strong> based in Pakistan. With a strong foundation in Computer Science and hands-on experience in full-stack web development, I build fast, scalable, and secure web applications that solve real-world problems.
            </p>
            <p>
              On the backend, I specialize in <strong>Laravel</strong> — crafting robust REST APIs, authentication systems, and dynamic web apps. On the frontend, I build interactive, component-driven UIs with <strong>Angular</strong> and modern JavaScript frameworks.
            </p>
            <p>
              Beyond development, I help businesses grow their online presence as an <strong>SEO Backlinks Expert</strong>. I have a proven track record of building high-quality, authoritative backlinks that boost search rankings and drive targeted traffic.
            </p>
            <p>
              I&apos;m always eager to learn new technologies, take on challenging projects, and deliver results that exceed expectations. Let&apos;s build something great together!
            </p>
            <div className="about-info">
              <div><strong>Name:</strong> <span>{site.name}</span></div>
              <div><strong>Email:</strong> <span>{site.email}</span></div>
              <div><strong>Location:</strong> <span>{site.location}</span></div>
              <div><strong>Freelance:</strong> <span>{site.freelance}</span></div>
            </div>
            <div className="hero-buttons" style={{ marginTop: "30px" }}>
              <Link to="/contact" className="btn-primary">Hire Me</Link>
              <Link to="/skills" className="btn-secondary">View My Skills</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
