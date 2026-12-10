import { profile } from "../content/profile";

type DrawerProps = {
  onClose: () => void;
};

function Drawer({ onClose }: DrawerProps) {
  return (
    <nav className="mobile-drawer" aria-label="Mobile navigation">
      <p>{profile.name}</p>

      <a href="#work" onClick={onClose}>Work</a>
      <a href="#experience" onClick={onClose}>Experience</a>
      <a href="#skills" onClick={onClose}>Skills</a>
      <a href="#about" onClick={onClose}>About</a>
      <a href="#contact" onClick={onClose}>Contact</a>
    </nav>
  );
}

export default Drawer;