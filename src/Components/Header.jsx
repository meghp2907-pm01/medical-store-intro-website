import React from "react";
import { Link } from "react-router-dom";


function Header() {
  return (
    <header>
        <h1>MedicalStore</h1>
      <nav>
       
        <Link to="/about">About</Link>
               
      </nav>
    </header>
  );
}

export default Header;