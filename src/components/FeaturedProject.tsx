
import { Link } from "react-router-dom";

function FeaturedProject() {
  return (
    <section className="featured-project page-section" id="work">
<p className="hero-eyebrow">Featured project</p>

      <h2>Subscription & Billing Management System</h2>

      <p>
        A team capstone developed during my Infosys internship,
        focused on building a subscription and billing application.
      </p>

      <div className="project-stack">
        <span>Java</span>
        <span>Spring Boot</span>
        <span>React</span>
        <span>TypeScript</span>
        <span>MySQL</span>
      </div>

      <Link to="/projects/billing-system">
        Explore project case study ↗
      </Link>
    </section>
  );
}

export default FeaturedProject;
