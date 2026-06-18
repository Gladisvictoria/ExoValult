import { useState, useEffect } from "react";
import logo from "../assets/exovault-logo.png";

function Navbar({ page, setPage }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
      <div className="nav-logo" onClick={() => setPage("home")}>
        <img src={logo} alt="EXOVAULT Logo" className="nav-logo-icon" />
        <span className="nav-logo-text">
          EXO<span>VAULT</span>
        </span>
      </div>

      <div className="nav-links">
        {[
          ["home", "Home"],
          ["generate", "Generate"],
          ["dashboard", "Dashboard"],
          ["interview", "Interview Prep"],
        ].map(([p, l]) => (
          <button
            key={p}
            className="nav-link"
            style={page === p ? { color: "var(--text)" } : {}}
            onClick={() => setPage(p)}
          >
            {l}
          </button>
        ))}
      </div>

      <button className="nav-cta" onClick={() =>{console.log("NAV BUTTON CLICKED"); setPage("generate")}}>
        Start Building →
      </button>
    </nav>
  );
}

export default Navbar;