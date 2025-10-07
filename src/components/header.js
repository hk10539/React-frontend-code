import React, { useState } from "react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      style={{
        padding: "12px 20px",
        backgroundColor: "#222",
        color: "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Logo / Brand */}
      <h1 style={{ margin: 0, fontSize: "20px", fontWeight: "bold", color: "#06b6d4" }}>
        MR BLACK HOOD
      </h1>
      
      {/* Desktop Nav */}
      <nav
        style={{
          display: menuOpen ? "flex" : "none",
          flexDirection: "column",
          gap: "10px",
          position: "absolute",
          top: "60px",
          right: "20px",
          backgroundColor: "#333",
          padding: "15px",
          borderRadius: "8px",
        }}
        className="nav-menu"
      >
        <a href="#about" style={linkStyle}>
          About
        </a>
        <a href="#projects" style={linkStyle}>
          Projects
        </a>
        <a href="#blog" style={linkStyle}>
          Blog
        </a>
        <a href="#contact" style={linkStyle}>
          Contact
        </a>
      </nav>

      {/* Hamburger Button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          background: "none",
          border: "none",
          fontSize: "24px",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        ☰
      </button>
    </header>
  );
};

// Common link style
const linkStyle = {
  color: "#fff",
  textDecoration: "none",
  fontSize: "14px",
};

export default Header;
