// src/components/Navbar.jsx
import React from "react";

export default function Navbar({ title = "Docs", theme, onToggleTheme }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="logo glow-title">{title}</div> {/* ← ADD CLASS HERE */}
      </div>

      <div className="topbar-right">
        <button
          className="theme-btn"
          aria-label="Toggle theme"
          onClick={onToggleTheme}
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
      </div>
    </header>
  );
}
