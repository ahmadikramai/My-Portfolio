import { useEffect } from "react";
import { Link } from "react-router-dom";
import useTyping from "../components/useTyping.js";
import { site, services, projects, education, skillCategories, toolTags } from "../data/siteData.js";
import profileImg from "../assets/Ahmed.jpg";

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
    // initial check
    const t = setTimeout(check, 200);
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", check);
    };
  }, []);
}

export default function Home() {
  usePageMeta(
    "Muhammad Ahmad | Laravel & Angular Developer | SEO Backlinks Expert",
    "Muhammad Ahmad — professional Laravel & Angular web developer and SEO backlinks expert. Specializing in responsive, high-performance web applications and SEO link building services."
  );
  const typed = useTyping(site.typedWords);
  useSkillBars();

  // Split skill categories for the home page layout (matches original: backend+seo in col 1, frontend+tools in col 2)
  const backend = skillCategories.find((c) => c.heading === "Backend Development");
  const seo = skillCategories.find((c) => c.heading === "SEO & Marketing");
  const frontend = skillCategories.find((c) => c.heading === "Frontend Development");

  return (
    <>
      <section id="home" className="hero">
        <div className="hero-text">
          <div className="greeting">{site.heroGreeting}</div>
          <h1>
            Hi, I&apos;m <span>{site.name}</span>
          </h1>
          <div className="typewrite">
            <span className="typed-text" id="typed-text">{typed}</span>
          </div>
          <p>
            A passionate <strong style={{ color: "#38bdf8" }}>Laravel &amp; Angular Developer</strong> and{" "}
            <strong style={{ color: "#38bdf8" }}>SEO Backlinks Expert</strong> with experience in building scalable web applications and driving organic growth through strategic link building. I transform ideas into powerful digital experiences.
          </p>
          <div className="hero-social">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                <i className={s.icon} aria-hidden="true"></i>
              </a>
            ))}
          </div>
          <div className="hero-buttons">
            <Link to="/projects" className="btn-primary">View My Work</Link>
            <Link to="/contact" className="btn-secondary">Hire Me</Link>
          </div>
        </div>
        <div className="hero-image">
          <img src={profileImg} alt="Muhammad Ahmad - Laravel & Angular Developer" />
        </div>
      </section>

      <section id="about" className="section">
        <div className="section-title">About Me</div>
        <h2>Who I Am</h2>
        <p>Get to know me better — my background, expertise, and what drives me to build exceptional digital products.</p>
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
              Beyond development, I help businesses grow their online presence as an <strong>SEO Backlinks Expert</strong>, building high-quality, authoritative backlinks that boost search rankings and drive targeted traffic.
            </p>
            <div className="about-info">
              <div><strong>Name:</strong> <span>{site.name}</span></div>
              <div><strong>Email:</strong> <span>{site.email}</span></div>
              <div><strong>Location:</strong> <span>{site.location}</span></div>
              <div><strong>Freelance:</strong> <span>{site.freelance}</span></div>
            </div>
            <div className="hero-buttons" style={{ justifyContent: "center", marginTop: "30px" }}>
              <Link to="/about" className="btn-primary">More About Me</Link>
              <Link to="/contact" className="btn-secondary">Hire Me</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="section-title">What I Do</div>
        <h2>My Services</h2>
        <p>Professional solutions tailored to your business needs — from web development to SEO growth.</p>
        <div className="services-grid">
          {services.map((s) => (
            <div className="service-card" key={s.title}>
              <i className={s.icon} aria-hidden="true"></i>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </div>
          ))}
        </div>
        <div className="hero-buttons" style={{ justifyContent: "center", marginTop: "40px" }}>
          <Link to="/services" className="btn-primary">All Services</Link>
          <Link to="/contact" className="btn-secondary">Get a Quote</Link>
        </div>
      </section>

      <section id="projects" className="section">
        <div className="section-title">Portfolio</div>
        <h2>My Projects</h2>
        <p>A selection of projects I&apos;ve built — showcasing my skills in Laravel, Angular, and modern web development.</p>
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
          <Link to="/projects" className="btn-primary">View All Projects</Link>
          <Link to="/contact" className="btn-secondary">Start a Project</Link>
        </div>
      </section>

      <section id="skills" className="section">
        <div className="section-title">My Expertise</div>
        <h2>Skills &amp; Proficiency</h2>
        <p>Technologies, frameworks, and tools I work with to deliver high-quality results.</p>
        <div className="skills-container">
          <div className="skill-category">
            <h3><i className={`${backend.icon}`} style={{ marginRight: "10px" }} aria-hidden="true"></i> {backend.heading}</h3>
            {backend.skills.map((sk) => (
              <div className="skill-item" key={sk.name}>
                <div className="skill-name"><span>{sk.name}</span><span>{sk.value}%</span></div>
                <div className="skill-bar"><div className="fill" data-width={sk.value}></div></div>
              </div>
            ))}
            <h3 style={{ marginTop: "25px" }}><i className={`${seo.icon}`} style={{ marginRight: "10px" }} aria-hidden="true"></i> {seo.heading}</h3>
            {seo.skills.map((sk) => (
              <div className="skill-item" key={sk.name}>
                <div className="skill-name"><span>{sk.name}</span><span>{sk.value}%</span></div>
                <div className="skill-bar"><div className="fill" data-width={sk.value}></div></div>
              </div>
            ))}
          </div>
          <div className="skill-category">
            <h3><i className={`${frontend.icon}`} style={{ marginRight: "10px" }} aria-hidden="true"></i> {frontend.heading}</h3>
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
          <Link to="/skills" className="btn-primary">All Skills</Link>
          <Link to="/contact" className="btn-secondary">Let&apos;s Work Together</Link>
        </div>
      </section>

      <section id="education" className="section">
        <div className="section-title">Education</div>
        <h2>My Academic Background</h2>
        <p>My educational journey that built the foundation for my career in technology.</p>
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
          <Link to="/education" className="btn-primary">View Education</Link>
          <Link to="/contact" className="btn-secondary">Get In Touch</Link>
        </div>
      </section>
    </>
  );
}
