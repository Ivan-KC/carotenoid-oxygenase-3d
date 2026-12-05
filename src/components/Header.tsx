import { useState } from "react";
import { NavLink } from "react-router-dom";

import type { Language } from "../i18n/types";
import { getTranslations } from "../i18n";

import "../styles/header/header.css";
import "../styles/header/menu-button.css";
import "../styles/header/menu.css";

interface HeaderProps {
  language: Language;
  onLanguageChange: (language: Language) => void;
}

function Header({ language, onLanguageChange }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = getTranslations(language).header;

  return (
    <header className="app-header">
      <div className="header-title">
        <h1>{t.title}</h1>
        <p>{t.subtitle}</p>
      </div>

      <div className="header-menu-container">
        <button
          className="menu-button"
          aria-label={menuOpen ? t.closeMenu : t.openMenu}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>

        {menuOpen && (
          <div className="menu-panel">
            <h3>{t.navigation}</h3>

            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `menu-option ${isActive ? "active" : ""}`
              }
              onClick={() => setMenuOpen(false)}
            >
              {t.home}
            </NavLink>

            <NavLink
              to="/carotene-simulation"
              className={({ isActive }) =>
                `menu-option ${isActive ? "active" : ""}`
              }
              onClick={() => setMenuOpen(false)}
            >
              {t.caroteneSimulation}
            </NavLink>

            <NavLink
              to="/protein-structure"
              className={({ isActive }) =>
                `menu-option ${isActive ? "active" : ""}`
              }
              onClick={() => setMenuOpen(false)}
            >
              {t.proteinStructure}
            </NavLink>

            <h3>{t.language}</h3>

            <button
              className={`menu-option ${language === "es" ? "active" : ""}`}
              onClick={() => onLanguageChange("es")}
            >
              {t.spanish}
            </button>

            <button
              className={`menu-option ${language === "en" ? "active" : ""}`}
              onClick={() => onLanguageChange("en")}
            >
              {t.english}
            </button>

            <div className="menu-footer">
              <span>
                {"Ivan KC 2026 - "}
                <a
                  href="https://github.com/Ivan-KC/carotenoid-oxygenase-3d"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Github
                </a>
              </span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;