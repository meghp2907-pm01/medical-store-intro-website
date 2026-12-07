
import React, { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import "./Header.css";

function Header() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  // HEADER SEARCH FUNCTION
  const handleSearch = (e) => {
    e.preventDefault();

    const search = searchTerm.trim().toLowerCase();

    if (!search) {
      return;
    }

    // SEARCH WEBSITE PAGES
    if (search === "home" || search === "homepage") {
      navigate("/");
    }
    else if (search.includes("about")) {
      navigate("/about");
    }
    else if (search.includes("service")) {
      navigate("/services");
    }
    else if (search.includes("contact")) {
      navigate("/contact");
    }

    // SEARCH PRODUCTS
    else if (
      search.includes("product") ||
      search.includes("tablet") ||
      search.includes("capsule") ||
      search.includes("syrup") ||
      search.includes("surgical") ||
      search.includes("healthcare") ||
      search.includes("first aid") ||
      search.includes("personal care") ||
      search.includes("medicine") ||
      search.includes("pharmaceutical")
    ) {
      navigate(`/products?search=${encodeURIComponent(search)}`);
    }

    // INVALID SEARCH
    else {
      alert("No matching page or product found!");
    }

    setSearchTerm("");
  };

  return (
    <header className="main-header">

      {/* LOGO */}
      <Link to="/" className="logo-link">
        <img
          src="/see7.png"
          alt="Shree Sai Enterprise"
          className="logo"
        />
      </Link>

      {/* NAVIGATION */}
      <nav className="navbar">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          About
        </NavLink>

        <NavLink
          to="/products"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Products
        </NavLink>

        <NavLink
          to="/services"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Services
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Contact
        </NavLink>
      </nav>

      {/* HEADER SEARCH BAR */}
      <form
        className="header-search"
        onSubmit={handleSearch}
      >
        <input
          type="search"
          placeholder="Search pages or products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label="Search pages or products"
        />

        <button
          type="submit"
          aria-label="Submit search"
        >
          <span>⌕</span>
        </button>
      </form>

      {/* CONTACT BUTTON */}
      <Link to="/contact" className="header-btn">
        Get in Touch →
      </Link>

    </header>
  );
}

export default Header;
