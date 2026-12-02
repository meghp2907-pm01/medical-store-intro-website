import React, { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you! Your message has been submitted.");

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div className="contact-page">

      {/* Contact Hero */}
      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>
          Get in touch with Shree Sai Enterprise
          for pharmaceutical wholesale enquiries.
        </p>
      </section>

      {/* Contact Information */}
      <section className="contact-container">

        <div className="contact-info">
          <h2>Get In Touch</h2>

          <p className="contact-intro">
            Have questions about our pharmaceutical products
            or wholesale services? We are here to help you.
          </p>

          <div className="contact-item">
            <span>📍</span>
            <div>
              <h3>Our Address</h3>
              <p>Siyapura,Raopura,vadodara</p>
            </div>
          </div>

          <div className="contact-item">
            <span>📞</span>
            <div>
              <h3>Phone Number</h3>
              <p>8320026883</p>
            </div>
          </div>

          <div className="contact-item">
            <span>✉️</span>
            <div>
              <h3>Email Address</h3>
              <p>shreesaienterprise22@gmail.com</p>
            </div>
          </div>

          <div className="contact-item">
            <span>🕒</span>
            <div>
              <h3>Business Hours</h3>
              <p>Monday - Saturday: 9:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-box">
          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Your Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Your Message</label>
              <textarea
                name="message"
                placeholder="Write your message here..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="contact-submit-btn">
              Send Message →
            </button>

          </form>
        </div>

      </section>

      {/* Bottom Contact Section */}
      <section className="contact-bottom">
        <h2>Shree Sai Enterprise</h2>
        <p>Pharmaceutical Distributors</p>
        <p>Quality Products | Reliable Service | Customer Trust</p>
      </section>

    </div>
  );
}

export default Contact;