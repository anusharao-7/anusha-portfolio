import { profile } from "../content/profile";

type MobileBarProps = {
  onMenuClick: () => void;
};

function MobileBar({ onMenuClick }: MobileBarProps) {
  return (
    <header className="mobile-bar">
      <span>{profile.name}</span>

      <button type="button" onClick={onMenuClick}>
        Menu
      </button>
    </header>
  );
}

export default MobileBar;