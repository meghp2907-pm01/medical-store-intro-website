import React from "react";
import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <div className="about-page">

      {/* About Hero Section */}
      <section className="about-hero">
        <h1>About Us</h1>
        <p>
          Your Trusted Partner in Pharmaceutical Distribution
        </p>
      </section>

      {/* Company Introduction */}
      <section className="about-intro">

        <div className="about-intro-content">
          <h2>Welcome to Shree Sai Enterprise</h2>

          <p>
            Shree Sai Enterprise is a pharmaceutical wholesale
            distribution company committed to supplying quality
            medicines and healthcare products to medical stores,
            pharmacies and hospitals.
          </p>

          <p>
            We focus on reliable service, genuine products,
            competitive wholesale prices and timely delivery.
            Our aim is to build long-term relationships with
            our customers through trust and dedication.
          </p>

          <Link to="/contact" className="about-contact-btn">
            Contact Us →
          </Link>
        </div>

        <div className="about-intro-image">
          <div className="about-medical-icon">✚</div>
          <h2>Shree Sai Enterprise</h2>
          <p>Pharmaceutical Distributors</p>
        </div>

      </section>

      {/* Mission and Vision */}
      <section className="mission-vision">

        <div className="about-card">
          <span>🎯</span>
          <h2>Our Mission</h2>
          <p>
            To provide quality pharmaceutical products with
            reliable wholesale services and timely delivery
            to our customers.
          </p>
        </div>

        <div className="about-card">
          <span>👁️</span>
          <h2>Our Vision</h2>
          <p>
            To become a trusted pharmaceutical distribution
            partner by maintaining quality, honesty and
            customer satisfaction.
          </p>
        </div>

      </section>

      {/* Why Choose Us */}
      <section className="about-why">
        <h2>Why Choose Us?</h2>
        <p className="about-description">
          We believe in providing dependable service and building
          strong relationships with our customers.
        </p>

        <div className="about-benefits">

          <div className="benefit">
            <span>💊</span>
            <h3>Quality Products</h3>
            <p>We focus on supplying genuine pharmaceutical products.</p>
          </div>

          <div className="benefit">
            <span>🤝</span>
            <h3>Customer Trust</h3>
            <p>We value our customers and their business relationships.</p>
          </div>

          <div className="benefit">
            <span>🚚</span>
            <h3>Timely Delivery</h3>
            <p>We aim to provide reliable and timely distribution.</p>
          </div>

          <div className="benefit">
            <span>📞</span>
            <h3>Customer Support</h3>
            <p>We are committed to helping our customers.</p>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section className="about-bottom">
        <h2>Let's Build a Healthy Partnership</h2>
        <p>
          Contact Shree Sai Enterprise for your pharmaceutical
          wholesale requirements.
        </p>

        <Link to="/contact" className="about-bottom-btn">
          Get in Touch →
        </Link>
      </section>

    </div>
  );
}

export default About;