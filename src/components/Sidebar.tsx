import { profile } from "../content/profile";
import useScrollSpy from "../hooks/useScrollSpy";

type SidebarProps = {
  compact: boolean;
  onToggle: () => void;
};

function Sidebar({ compact, onToggle }: SidebarProps) {
  const activeSection = useScrollSpy([
  "work",
  "experience",
  "skills",
  "about",
  "contact",
]);
  const navigation = [
    { label: "Work", href: "#work", icon: "▦" },
    { label: "Experience", href: "#experience", icon: "◷" },
    { label: "Skills", href: "#skills", icon: "◇" },
    { label: "About", href: "#about", icon: "◎" },
    { label: "Contact", href: "#contact", icon: "✉" },
  ];

  return (
    <aside className={`sidebar ${compact ? "is-compact" : ""}`}>
      <div className="sidebar-identity">
        <button
          type="button"
          className="sidebar-toggle"
          onClick={onToggle}
          aria-label={compact ? "Expand sidebar" : "Collapse sidebar"}
          title={compact ? "Expand sidebar" : "Collapse sidebar"}
        >
          {compact ? "→" : "←"}
        </button>

        {!compact && (
          <>
            <h2>{profile.name}</h2>
            <p>
              {profile.role} · {profile.company}
            </p>
          </>
        )}
      </div>

      <nav className="sidebar-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <a
  key={item.href}
  href={item.href}
  title={item.label}
  aria-label={item.label}
  className={activeSection === item.href.slice(1) ? "active" : ""}
  aria-current={activeSection === item.href.slice(1) ? "location" : undefined}
>
            <span className="nav-icon" aria-hidden="true">
              {item.icon}
            </span>
            <span className="nav-label">{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="sidebar-links">
        <a href="/resume.pdf" target="_blank" rel="noreferrer">
          Download resume ↗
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
    </aside>
  );
}

export default Sidebar;