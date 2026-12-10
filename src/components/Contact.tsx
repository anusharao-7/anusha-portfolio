
import { profile } from "../content/profile";

function Contact() {
  return (
    <>
      <section className="page-section" id="contact">
        <p className="hero-eyebrow">Contact</p>

        <h2>Let's connect.</h2>

        <p>
          Open to Java Backend Developer and SDE-1 opportunities.
          Feel free to reach out to discuss software engineering roles,
          projects or collaboration.
        </p>

        <div className="contact-links">
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
            target="_blank"
            rel="noreferrer"
          >
            Email ↗
          </a>

          <a href="/resume.pdf" target="_blank" rel="noreferrer">
            Resume ↗
          </a>

          <a
            href="https://www.linkedin.com/in/anusha-rao-aiml/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>

          <a
            href="https://github.com/anusharao-7"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Anusha A Rao. All rights reserved.</p>
        <p>Designed and built with React and TypeScript.</p>
      </footer>
    </>
  );
}

export default Contact;
