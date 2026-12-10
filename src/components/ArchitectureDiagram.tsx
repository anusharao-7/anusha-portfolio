
const commands = [
  { command: "cd /home", label: "Home", target: "#home" },
  { command: "cd /work", label: "Projects", target: "#work" },
  { command: "cd /experience", label: "Experience", target: "#experience" },
  { command: "cd /skills", label: "Skills", target: "#skills" },
  { command: "cd /about", label: "About", target: "#about" },
  { command: "cd /contact", label: "Contact", target: "#contact" },
];

function CommandPanel() {
  return (
    <div className="command-panel">
      <div className="command-header">
        <div className="command-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="command-title">anusha@workspace</span>
      </div>

      <div className="command-body">
        <p className="command-path">~/portfolio</p>

        <p className="command-hint">
          Select a command to explore
        </p>

        <div className="command-list">
          {commands.map((item, index) => (
            <a
              key={item.target}
              href={item.target}
              className="command-line command-link"
              style={{ "--command-index": index } as React.CSSProperties}
              aria-label={`Navigate to ${item.label}`}
            >
              <span className="command-symbol">$</span>
              <span className="command-typed">{item.command}</span>
              <span className="command-label">{item.label}</span>
            </a>
          ))}
        </div>

        <div className="command-cursor">
          <span>$</span>
          <i />
        </div>
      </div>

      <div className="command-footer">
        <span>INTERACTIVE WORKSPACE</span>
        <span>JAVA · REACT · TYPESCRIPT</span>
      </div>
    </div>
  );
}

export default CommandPanel;
