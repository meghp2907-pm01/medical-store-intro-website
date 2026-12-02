import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header>
      <Link to="/">
        <img src="/sse1.png" alt="Shree Sai Enterprise" className="logo"/>
      </Link>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>  
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}

export default Header;