
import ArchitectureDiagram from "./ArchitectureDiagram";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-eyebrow">Hello, I'm</p>

        <h1>Anusha A Rao.</h1>

        <h2 className="hero-role">
          Java backend developer focused on building
          reliable software with Spring Boot.
        </h2>

        <p className="hero-description">
          I'm a Systems Engineer at Infosys with hands-on
          experience building backend and full-stack features
          using Java, Spring Boot, React and TypeScript.
          I enjoy turning practical problems into software
          that is clear, reliable and maintainable.
        </p>

        <p className="hero-proof">
          Infosys · Top 25 National Finalist among 5,611 teams
          at the AI for Truth Hackathon.
        </p>

        <div className="hero-actions">
          <a href="#work">Explore my projects →</a>

          <a href="/resume.pdf" target="_blank" rel="noreferrer">
            View resume ↗
          </a>

          <a href="#contact">Get in touch</a>
        </div>
      </div>

      <div className="hero-visual">
        <ArchitectureDiagram />
      </div>
    </section>
  );
}

export default Hero;
