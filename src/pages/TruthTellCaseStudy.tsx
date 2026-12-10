
import { Link } from "react-router-dom";

function TruthTellCaseStudy() {
  return (
    <main className="case-study">
      <Link to="/" className="case-back-link">
        ← Back to portfolio
      </Link>

      <p className="hero-eyebrow">Independent project · 2025</p>

      <h1>TruthTell</h1>

      <p className="case-study-intro">
        An independently developed misinformation analysis
        application that uses news retrieval and TF-IDF-based
        text similarity to assess user-submitted information.
      </p>

      <div className="case-study-meta">
        <div>
          <span>ROLE</span>
          <p>Independent Developer</p>
        </div>

        <div>
          <span>ACHIEVEMENT</span>
          <p>Top 25 National Finalist</p>
        </div>

        <div>
          <span>TECHNOLOGY</span>
          <p>Python · NLP · TF-IDF · News API</p>
        </div>
      </div>

      <section className="case-section">
        <p className="hero-eyebrow">The problem</p>

        <h2>Finding reliable information online isn't always easy.</h2>

        <p>
          Misleading information can spread quickly online.
          When users encounter an unfamiliar news headline
          or statement, finding relevant news coverage and
          assessing its credibility can be challenging.
        </p>

        <p>
          I wanted to explore how news retrieval and text
          similarity could help users examine information
          more systematically.
        </p>
      </section>

      <section className="case-section">
        <p className="hero-eyebrow">The solution</p>

        <h2>A way to compare claims with relevant news.</h2>

        <p>
          TruthTell allows users to submit a news title,
          statement or message. The application retrieves
          relevant news articles through a news API and
          compares their content with the submitted text
          using TF-IDF-based similarity.
        </p>

        <p>
          Based on the comparison, the application presents
          an assessment labelled as correct or false.
          This is a similarity-based assessment, not a
          guarantee of factual accuracy.
        </p>
      </section>

      <section className="case-section">
        <p className="hero-eyebrow">How it works</p>

        <h2>From user input to an assessment.</h2>

        
<div className="truth-workflow">
  <div className="truth-workflow-step">
    <span>01</span>
    <h3>User Input</h3>
    <p>News title, statement or message</p>
  </div>

  <div className="truth-workflow-arrow">↓</div>

  <div className="truth-workflow-step">
    <span>02</span>
    <h3>News Retrieval</h3>
    <p>Relevant articles retrieved through a news API</p>
  </div>

  <div className="truth-workflow-arrow">↓</div>

  <div className="truth-workflow-step">
    <span>03</span>
    <h3>TF-IDF Similarity</h3>
    <p>Compare submitted text with retrieved news</p>
  </div>

  <div className="truth-workflow-arrow">↓</div>

  <div className="truth-workflow-step">
    <span>04</span>
    <h3>Assessment</h3>
    <p>Present the application's correct or false assessment</p>
  </div>
</div>

      </section>

      <section className="case-section">
        <p className="hero-eyebrow">Technology stack</p>

        <h2>Tools behind TruthTell.</h2>

        <div className="tech-stack-grid">
          <div>
            <h3>Programming</h3>
            <p>Python</p>
          </div>

          <div>
            <h3>Text Processing</h3>
            <p>TF-IDF · NLP</p>
          </div>

          <div>
            <h3>External Data</h3>
            <p>News API</p>
          </div>
        </div>
      </section>


<section className="case-section">
  <p className="hero-eyebrow">Technical implementation</p>

  <h2>Connecting news retrieval with text similarity.</h2>

  <p>
    The application uses a news API to retrieve articles
    related to the information submitted by the user.
    TF-IDF (Term Frequency–Inverse Document Frequency)
    is then used to represent the text and support
    similarity comparisons.
  </p>

  <p>
    This approach helped connect external news retrieval
    with a text-based analysis workflow, allowing the
    application to present a similarity-based assessment
    to the user.
  </p>
</section>


      <section className="case-section">
        <p className="hero-eyebrow">My contribution</p>

        <h2>Designed and developed independently.</h2>

        <p>
          I independently built TruthTell, taking ownership
          of the application from user input and news retrieval
          to text comparison and result presentation.
        </p>

        <ul className="learning-list">
          <li>
            Integrated a news API to retrieve relevant
            articles based on user-submitted information.
          </li>
          <li>
            Implemented TF-IDF-based text similarity
            for comparing submitted text with retrieved news.
          </li>
          <li>
            Developed the assessment flow to present
            results to users.
          </li>
          <li>
            Independently handled the application's
            overall development.
          </li>
        </ul>
      </section>

      <section className="case-section">
        <p className="hero-eyebrow">Recognition</p>

        <h2>Top 25 National Finalist among 5,611 teams.</h2>

        <p>
          TruthTell was recognised as a Top 25 National
          Finalist in the AI for Truth Hackathon.
        </p>

        
<div className="case-study-meta">
  <div>
    <span>ROLE</span>
    <p>Independent Developer</p>
  </div>

  <div className="truth-achievement">
    <span>HACKATHON RECOGNITION</span>
    <p>Top 25 National Finalist</p>
    <small>Among 5,611 participating teams</small>
  </div>

  <div>
    <span>TECHNOLOGY</span>
    <p>Python · NLP · TF-IDF · News API</p>
  </div>
</div>

        <p>
          <strong>Selection process:</strong> October 2024 –
          February 2025.
        </p>
      </section>

    </main>
  );
}

export default TruthTellCaseStudy;
