import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import BillingCaseStudy from "./pages/BillingCaseStudy";
import TruthTellCaseStudy from "./pages/TruthTellCaseStudy";
import NotFound from "./pages/NotFound";

function App() {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    return localStorage.getItem("portfolio-theme") === "dark"
  ? "dark"
  : "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  return (
    <BrowserRouter>
      <button
        type="button"
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      >
        {theme === "dark" ? "☼ Light theme" : "☾ Dark theme"}
      </button>

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/projects/billing-system"
          element={<BillingCaseStudy />}
        />

        <Route
          path="/projects/truthtell"
          element={<TruthTellCaseStudy />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;