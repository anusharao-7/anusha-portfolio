type ProjectRowProps = {
  title: string;
  description: string;
  onClick: () => void;
};

function ProjectRow({ title, description, onClick }: ProjectRowProps) {
  return (
    <button
      type="button"
      className="project-row"
      onClick={onClick}
    >
      <span>
        <strong>{title}</strong>
        <small>{description}</small>
      </span>

      <span aria-hidden="true">→</span>
    </button>
  );
}

export default ProjectRow;