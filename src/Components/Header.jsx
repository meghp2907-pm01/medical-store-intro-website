import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
      <Link to="/">
        <img src="/medlogo.png" alt="medi" className="logo"/>
      </Link>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/product">Product</Link>
        <Link to="/FAQs">FAQs</Link>
        
      </nav>
    </header>
  );
}

export default Header;