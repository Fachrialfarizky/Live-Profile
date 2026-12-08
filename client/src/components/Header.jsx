import { useState } from "react";

export default function Header({ brand }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <nav className="nav container">
        <a href="#hero" className="nav-logo">
          {brand}<span>.</span>
        </a>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li><a href="#about" onClick={closeMenu}>Tentang</a></li>
          <li><a href="#experience" onClick={closeMenu}>Pengalaman</a></li>
          <li><a href="#portfolio" onClick={closeMenu}>Portofolio</a></li>
          <li><a href="#contact" onClick={closeMenu}>Kontak</a></li>
        </ul>

        <button
          className="btn-icon menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Buka menu"
        >
          ☰
        </button>
      </nav>
    </header>
  );
}
