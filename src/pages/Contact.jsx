import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { site } from "../data/siteData.js";

function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description);
  }, [title, description]);
}

const initialForm = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  usePageMeta(
    "Contact | Muhammad Ahmad",
    "Contact Muhammad Ahmad for Laravel & Angular development and SEO backlinks services. Available for freelance projects and collaborations."
  );

  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validate = () => {
    if (!form.name.trim()) return "Please enter your name.";
    if (!form.email.trim()) return "Please enter your email address.";
    // simple email check
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return "Please enter a valid email address.";
    if (!form.message.trim()) return "Please enter your message.";
    if (form.message.trim().length < 10) return "Please write a bit more detail in your message (at least 10 characters).";
    return "";
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });
    const error = validate();
    if (error) {
      setStatus({ type: "error", message: error });
      return;
    }

    setSubmitting(true);
    try {
      const payload = new FormData();
      payload.append("name", form.name);
      payload.append("email", form.email);
      payload.append("subject", form.subject);
      payload.append("message", form.message);
      payload.append("_captcha", "true");
      payload.append("_template", "table");

      const res = await fetch("https://formsubmit.co/ajax/businessofahmad.1@gmail.com", {
        method: "POST",
        body: payload,
        headers: { Accept: "application/json" },
      });

      if (!res.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await res.json().catch(() => ({}));
      if (data && data.success === "false") {
        throw new Error("Submission failed");
      }

      setStatus({
        type: "success",
        message: "Thank you! Your message has been sent successfully. I'll get back to you soon.",
      });
      setForm(initialForm);
    } catch (err) {
      // Fallback: submit via native form post to FormSubmit (opens in same tab) is not ideal in SPA.
      // Instead show a helpful message and provide mailto fallback.
      setStatus({
        type: "error",
        message:
          "Something went wrong while sending your message. Please try again, or email me directly at businessofahmad.1@gmail.com.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <header className="page-header">
        <div className="section-title">Get In Touch</div>
        <h1>Contact Me</h1>
        <p>Have a project in mind or want to discuss a collaboration? I&apos;d love to hear from you.</p>
      </header>

      <section id="contact" className="section">
        <div className="contact-grid">
          <div className="contact-info">
            <h3>Let&apos;s Talk</h3>
            <p>I&apos;m currently available for freelance projects, full-time positions, and SEO consulting. Reach out and let&apos;s discuss how I can help you achieve your goals.</p>
            <div className="contact-detail">
              <i className="fas fa-envelope" aria-hidden="true"></i>
              <div>
                <strong>Email</strong>
                <span>{site.email}</span>
              </div>
            </div>
            <div className="contact-detail">
              <i className="fas fa-map-marker-alt" aria-hidden="true"></i>
              <div>
                <strong>Location</strong>
                <span>{site.location}</span>
              </div>
            </div>
            <div className="contact-detail">
              <i className="fas fa-check-circle" aria-hidden="true"></i>
              <div>
                <strong>Availability</strong>
                <span>{site.availability}</span>
              </div>
            </div>
            <div className="hero-buttons" style={{ marginTop: "25px" }}>
              <Link to="/services" className="btn-secondary">View Services</Link>
            </div>
          </div>

          <form className="contact-form" onSubmit={onSubmit} noValidate>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={onChange}
              required
              autoComplete="name"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={onChange}
              required
              autoComplete="email"
            />
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={form.subject}
              onChange={onChange}
              autoComplete="off"
            />
            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              value={form.message}
              onChange={onChange}
              required
            />
            <button type="submit" disabled={submitting}>
              {submitting ? "Sending..." : "Send Message"}{" "}
              <i className="fas fa-paper-plane" style={{ marginLeft: "8px" }} aria-hidden="true"></i>
            </button>
            {status.message && (
              <div className={`form-status ${status.type}`} role="status" aria-live="polite">
                {status.message}
              </div>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
