import { useNavigate } from "react-router-dom";
import ProjectRow from "./ProjectRow";

function OtherProjects() {
  const navigate = useNavigate();

  return (
    <section className="page-section" id="other-work">
      <p className="hero-eyebrow">Other projects</p>
      <h2>Other projects</h2>

      <ProjectRow
        title="TruthTell"
        description="Top 25 National Finalist among 5,611 teams · AI for Truth Hackathon · 2025"
        onClick={() => navigate("/projects/truthtell")}
      />
    </section>
  );
}

export default OtherProjects;