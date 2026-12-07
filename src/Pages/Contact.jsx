
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // SEND FORM DETAILS TO WHATSAPP
  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappNumber = "916351518908";

    const whatsappMessage = `
Hello Shree Sai Enterprise!

I want to make an enquiry.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

Message:
${formData.message}

Thank you.
    `;

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: ""
    });
  };

  return (
    <main className="contact-page">

      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-overlay"></div>

        <div className="contact-floating-icons" aria-hidden="true">
          <span className="floating-medical-icon icon-one">✚</span>
          <span className="floating-medical-icon icon-two">＋</span>
          <span className="floating-medical-icon icon-three">♡</span>
          <span className="floating-medical-icon icon-four">✚</span>
          <span className="floating-medical-icon icon-five">＋</span>
        </div>

        <div className="contact-hero-content">
          <span className="contact-label">
            SHREE SAI ENTERPRISE
          </span>

          <h1>Contact Us</h1>

          <p>
            We are here to support your pharmaceutical
            wholesale and distribution requirements.
          </p>

          <div className="hero-line"></div>
        </div>

        <div className="contact-heartbeat" aria-hidden="true">
          <svg viewBox="0 0 500 80">
            <polyline
              points="0,40 100,40 130,40 150,10 170,70 195,25 215,40 500,40"
              fill="none"
              stroke="#00a6c7"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </section>

      {/* Contact Main Section */}
      <section className="contact-container">

        {/* Left Information Section */}
        <div className="contact-info">
          <span className="section-label">GET IN TOUCH</span>

          <h2>Let's Connect With Us</h2>

          <p className="contact-intro">
            Have questions about our pharmaceutical products
            or wholesale services? Contact our team.
            We will be happy to assist you.
          </p>

          <div className="contact-item">
            <div className="contact-icon">📍</div>
            <div>
              <h3>Our Address</h3>
              <p>Siyapura, Raopura, Vadodara</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">📞</div>
            <div>
              <h3>Phone Number</h3>
              <a href="tel:8320026883">8320026883</a>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">✉️</div>
            <div>
              <h3>Email Address</h3>
              <a href="mailto:shreesaienterprise22@gmail.com">
                shreesaienterprise22@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">🕒</div>
            <div>
              <h3>Business Hours</h3>
              <p>Monday - Saturday</p>
              <p>9:00 AM - 6:00 PM</p>
            </div>
          </div>

          <div className="contact-trust">
            <span className="trust-icon">💊</span>
            <div>
              <h3>Your Trusted Healthcare Partner</h3>
              <p>
                Quality Products | Reliable Service |
                Customer Trust
              </p>
            </div>
          </div>
        </div>

        {/* Right Contact Form */}
        <div className="contact-form-box">
          <div className="form-heading">
            <span className="section-label">SEND AN ENQUIRY</span>

            <h2>Send Us a Message</h2>

            <p>
              Fill in the details below. We look forward
              to hearing from you.
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label htmlFor="name">Your Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                autoComplete="tel"
                pattern="[0-9+\-\s()]{7,20}"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message *</label>
              <textarea
                id="message"
                name="message"
                placeholder="Write your enquiry or message here..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="contact-submit-btn"
            >
              Send Message on WhatsApp <span>→</span>
            </button>

            <p className="form-note">
              Your WhatsApp application will open with your enquiry.
            </p>

          </form>
        </div>
      </section>

      {/* Bottom Section */}
      <section className="contact-bottom">
        <div className="bottom-icon">✚</div>

        <h2>Shree Sai Enterprise</h2>

        <h3>Pharmaceutical Distributors</h3>

        <Link to="/" className="back-home-btn">
          Back to Home →
        </Link>
      </section>

    </main>
  );
}

export default Contact;
