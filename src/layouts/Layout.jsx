import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import ScrollToTop from "../components/ScrollToTop.jsx";

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll(
        ".section, .page-header, .footer, .education-grid, .services-grid, .projects, .skills-container, .contact-grid, .about-content"
      )
    );

    if (!("IntersectionObserver" in window) || elements.length === 0) {
      elements.forEach((el) => el.classList.add("visible"));
      return undefined;
    }

    // Reset reveal state for the new route so animations feel fresh but don't hide content unnecessarily.
    elements.forEach((el) => {
      el.classList.add("reveal");
      // If it's already in view (e.g., top of page), reveal quickly.
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));

    // Fallback: make sure top elements become visible even if observer misses.
    const raf = requestAnimationFrame(() => {
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add("visible");
        }
      });
    });

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [pathname]);

  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
