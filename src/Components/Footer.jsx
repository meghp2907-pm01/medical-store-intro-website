
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="main-footer">

      <div className="footer-container">

        {/* Company Information */}
        <div className="footer-about">
          <Link to="/" className="footer-logo">
            <img src="/see7.png" alt="Shree Sai Enterprise Logo" />
          </Link>

          <h2>Shree Sai Enterprise</h2>
          <h4>Pharmaceutical Distributors</h4>

          <p>
            Your trusted partner in pharmaceutical wholesale
            distribution. We are committed to quality products,
            reliable service and customer satisfaction.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>

            <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Our Services</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/admin">Admin Login</Link></li>
          </ul>
        </div>

        {/* Our Services */}
        <div className="footer-links">
          <h3>Our Services</h3>

          <ul>
            <li>Medicine Wholesale</li>
            <li>Hospital Supply</li>
            <li>Healthcare Products</li>
            <li>Reliable Delivery</li>
            <li>Customer Support</li>
          </ul>
        </div>

        {/* Contact Information */}
        <div className="footer-contact">
          <h3>Contact Information</h3>

          <p>📍 shree sai enterprise, raopura.vadodara</p>
          <p>📞 8320026883</p>
          <p>✉️ 2009shreesaient@gmail.com</p>

          <div className="footer-social">
            <a href="https://www.facebook.com/"
              target="_blank" rel="noreferrer">Facebook</a>

            <a href="https://www.instagram.com/"
              target="_blank" rel="noreferrer">Instagram</a>

            <a href="https://www.linkedin.com/"
              target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Shree Sai Enterprise.
          All Rights Reserved.
        </p>

        <p>Designed with Care for Better Healthcare.</p>
      </div>

    </footer>
  );
}

export default Footer;
