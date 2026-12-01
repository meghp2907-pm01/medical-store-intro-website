
import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about">

      <div className="about-hero">
        <h1>About MedicalStore</h1>
        <p>Your Trusted Partner in Healthcare</p>
      </div>

      <div className="about-content">
        <h2>Who We Are</h2>

        <p>
          Welcome to MediStore! We are dedicated to providing
          quality medicines, healthcare products, and first aid
          essentials to help you maintain a healthy lifestyle.
        </p>

        <p>
          Our mission is to make healthcare products easily
          accessible and provide a reliable shopping experience
          for everyone.
        </p>
      </div>

      <div className="about-cards">

        <div className="about-card">
          <h3>Our Mission</h3>
          <p>
            To provide quality healthcare products and make
            healthcare accessible to everyone.
          </p>
        </div>

        <div className="about-card">
          <h3>Our Vision</h3>
          <p>
            To become a trusted destination for healthcare
            products and customer satisfaction.
          </p>
        </div>

        <div className="about-card">
          <h3>Our Values</h3>
          <p>
            Quality, trust, care, and customer satisfaction
            are at the heart of everything we do.
          </p>
        </div>

      </div>

    </section>
  );
}

export default About;
