import React from "react";
import { NavLink, Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="main-header">

      {/* Logo */}
      <Link to="/" className="logo-link">
        <img
          src="/sse5.png"
          alt="Shree Sai Enterprise"
          className="logo"
        />
      </Link>

      {/* Navigation */}
      <nav className="navbar">
        <NavLink to="/" end className={({ isActive }) =>
          isActive ? "nav-link active" : "nav-link"
        }>
          Home
        </NavLink>

        <NavLink to="/about" className={({ isActive }) =>
          isActive ? "nav-link active" : "nav-link"
        }>
          About
        </NavLink>

        <NavLink to="/services" className={({ isActive }) =>
          isActive ? "nav-link active" : "nav-link"
        }>
          Services
        </NavLink>

        <NavLink to="/products" className={({ isActive }) =>
          isActive ? "nav-link active" : "nav-link"
        }>
          Products
        </NavLink>

        <NavLink to="/contact" className={({ isActive }) =>
          isActive ? "nav-link active" : "nav-link"
        }>
          Contact
        </NavLink>
      </nav>

      {/* Contact Button */}
      <Link to="/contact" className="header-btn">
        Get in Touch →
      </Link>

    </header>
  );
}

export default Header;