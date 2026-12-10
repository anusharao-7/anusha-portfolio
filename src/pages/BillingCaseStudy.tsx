import { Link } from "react-router-dom";
function BillingCaseStudy() {
  return (
    <main className="case-study">
      <Link to="/" className="case-back-link">
  ← Back to portfolio
</Link>
<p className="hero-eyebrow">Project case study</p>

      <h1>Subscription & Billing Management System</h1>

      <p className="case-study-intro">
        A collaborative full-stack application developed as part of
        a five-member Infosys internship capstone project.
        The system focuses on managing subscription plans,
        customer subscriptions and billing workflows.
      </p>

      <div className="case-study-meta">
        <div>
          <span>ROLE</span>
<p>System Engineer Intern · Team Project</p>
        </div>

        <div>
          <span>TEAM</span>
          <p>5 Members</p>
        </div>

        <div>
          <span>TECHNOLOGY</span>
          <p>Java · Spring Boot · React · TypeScript · MySQL</p>
        </div>
      </div>

      
      <section className="case-section">
<p className="hero-eyebrow">The problem</p>

  <h2>Managing subscriptions shouldn't be complicated.</h2>

  <p>
    Businesses that offer subscription-based services need a reliable
    way to manage plans, customer subscriptions and recurring billing.
    Handling these workflows without a centralised system can make
    tracking subscription status and billing information difficult.
  </p>

  <p>
    Our team developed this application to bring these workflows
    together in one organised system.
  </p>
</section>

<section className="case-section">
  <p className="hero-eyebrow">The solution</p>

  <h2>A centralised subscription and billing platform.</h2>

  <p>
    We developed a full-stack application that brings subscription
    management and billing workflows into a single platform.
    It provides a structured way to organise subscription plans,
    manage customer subscriptions and track billing information.
  </p>

  <p>
    The application follows a frontend-backend-database architecture,
    with a React interface communicating with Spring Boot REST APIs
    and MySQL for data storage.
  </p>
</section>

<section className="case-section">
  <p className="hero-eyebrow">Technology stack</p>

  <h2>Tools behind the application.</h2>

  <div className="tech-stack-grid">
  <div>
    <h3>Backend</h3>
    <p>Java · Spring Boot · Spring Security · Spring Data JPA</p>
  </div>

  <div>
    <h3>Frontend</h3>
    <p>React · TypeScript · HTML · CSS</p>
  </div>

  <div>
    <h3>Database</h3>
    <p>MySQL</p>
  </div>

  <div>
    <h3>Testing & API Documentation</h3>
    <p>JUnit · Mockito · Swagger</p>
  </div>
</div>
</section>

<section className="case-section">
  <p className="hero-eyebrow">Application architecture</p>

  <h2>How the application works.</h2>

  <p>
    The application uses a layered architecture. The React frontend
    communicates with the Spring Boot backend through REST APIs.
    The backend handles application logic and interacts with MySQL
    through its data-access layer.
  </p>

  <div className="architecture-flow">
    <div>React + TypeScript</div>
    <span>↓</span>
    <div>REST APIs</div>
    <span>↓</span>
    <div>Spring Boot</div>
    <span>↓</span>
    <div>MySQL Database</div>
  </div>
</section>

<section className="case-section">
  <p className="hero-eyebrow">Team collaboration</p>

  <h2>Built through shared ownership.</h2>

  <p>
    The project was developed by a five-member team during our
    Infosys internship. We divided the work into user stories
    and collaborated across different parts of the application.
  </p>

  <p>
    Rather than working in isolation, we supported one another
    during development, discussed implementation approaches,
    helped resolve issues and coordinated our work to bring
    the different parts of the application together.
  </p>

  <p>
    This experience strengthened my understanding of collaborative
    software development, team communication, shared problem-solving
    and working with a common codebase.
  </p>
</section>

<section className="case-section">
  <p className="hero-eyebrow">Modules developed</p>

  <h2>Core workflows I worked on.</h2>

  <div className="tech-stack-grid">
    <div>
      <h3>01 · Plans</h3>
      <p>Create, edit, activate and deactivate subscription plans.</p>
    </div>

    <div>
      <h3>02 · Subscriptions</h3>
      <p>Create subscriptions and manage their lifecycle transitions.</p>
    </div>

    <div>
      <h3>03 · Invoices</h3>
      <p>Generate invoices, track their status and export PDFs.</p>
    </div>

    <div>
      <h3>04 · Payments</h3>
      <p>Record payments, track them and update invoice status.</p>
    </div>
  </div>
</section>

      <section className="case-section">
        <p className="hero-eyebrow">My contribution</p>
<h2>Four modules. End-to-end development.</h2>

        <p>
  I independently developed the Plan Management, Subscription
  Lifecycle Management, Invoice Management and Payment Management
  modules, working across both backend and frontend. I also
  supported teammates with other application features and
  integration tasks.
</p>

        <ul className="learning-list">
  <li>
  <strong>Plan Management:</strong> Developed functionality to
  create and edit subscription plans, along with controls to
  activate and deactivate plans.
</li>

 <li>
  <strong>Subscription Lifecycle Management:</strong> Developed
  the subscription creation workflow and implemented status
  transitions for activation, suspension, cancellation and
  reactivation.
</li>
  <li>
  <strong>Invoice Management:</strong> Developed invoice
  generation, invoice status tracking and PDF export
  functionality.
</li>
  <li>
  <strong>Payment Management:</strong> Developed payment
  recording and tracking functionality, including updates
  to invoice payment status.
</li>

  <li>
    <strong>Full-stack development:</strong> Worked across Spring Boot
    backend APIs and React/TypeScript frontend features.
  </li>
  <li>
    Supported teammates with other features and application integration.
  </li>
</ul>
      </section>

<section className="case-section">
  <p className="hero-eyebrow">Testing</p>

  <h2>Validating backend functionality.</h2>

  <p>
    Used JUnit and Mockito to write backend unit tests,
    validate business logic and test application behaviour
    with mocked dependencies.
  </p>

  <p>
    Used Swagger to explore and document REST API endpoints
    during development and API verification.
  </p>
</section>

<section className="case-section">
  <p className="hero-eyebrow">Key learnings</p>

  <h2>What this experience taught me.</h2>

  <ul className="learning-list">
    <li>Building full-stack applications using Java and React.</li>
    <li>Understanding how REST APIs connect frontend and backend systems.</li>
    <li>Working with relational databases and application data.</li>
    <li>Writing and understanding backend unit tests.</li>
    <li>Collaborating with a team through shared development tasks.</li>
    <li>Breaking larger requirements into manageable user stories.</li>
  </ul>
</section>

    </main>
  );
}

export default BillingCaseStudy;
