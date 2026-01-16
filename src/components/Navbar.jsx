import React, { useState, useEffect } from "react";
import "./Navbar.css";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add scroll listener
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "shadow" : ""}`}>
      <div className="navbar-container">
        <img src={logo} alt="Logo" className="logo" />

        {/* DESKTOP MENU */}
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#tools">Tools</a></li>
          <li><a href="#domains">Domains</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        {/* HAMBURGER */}
        <div
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <ul className="mobile-menu">
          <li onClick={() => setMenuOpen(false)}><a href="#home">Home</a></li>
          <li onClick={() => setMenuOpen(false)}><a href="#services">Services</a></li>
          <li onClick={() => setMenuOpen(false)}><a href="#tools">Tools</a></li>
          <li onClick={() => setMenuOpen(false)}><a href="#domains">Domains</a></li>
          <li onClick={() => setMenuOpen(false)}><a href="#contact">Contact</a></li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
