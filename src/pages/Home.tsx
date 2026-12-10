import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import MobileBar from "../components/MobileBar";
import Drawer from "../components/Drawer";
import Hero from "../components/Hero";
import FeaturedProject from "../components/FeaturedProject";
import Experience from "../components/Experience";
import Skills from "../components/Skills";
import About from "../components/About";
import Contact from "../components/Contact";
import OtherProjects from "../components/OtherProjects";
import useScrollReveal from "../hooks/useScrollReveal";

function Home() {
  useScrollReveal();
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarCompact, setSidebarCompact] = useState(false);
  useEffect(() => {
  const handleResize = () => {
    if (window.innerWidth > 768 && window.innerWidth <= 1100) {
      setSidebarCompact(true);
    } else if (window.innerWidth > 1100) {
      setSidebarCompact(false);
    }
  };

  handleResize();

  window.addEventListener("resize", handleResize);

  return () => {
    window.removeEventListener("resize", handleResize);
  };
}, []);
  return (
    <div className="app-layout">
      <Sidebar
        compact={sidebarCompact}
        onToggle={() => setSidebarCompact(!sidebarCompact)}
      />
      <MobileBar onMenuClick={() => setMenuOpen(!menuOpen)} />
      {menuOpen && <Drawer onClose={() => setMenuOpen(false)} />}

      <main
  id="main-content"
  className={`main-content ${sidebarCompact ? "sidebar-is-compact" : ""}`}
>
        <Hero />
        <FeaturedProject />
<OtherProjects />
<Experience />
        <Skills />
        <About />
        <Contact />
      </main>

      <a href="#main-content" className="skip-link">
  Skip to main content
</a>
    </div>
  );
}

export default Home;