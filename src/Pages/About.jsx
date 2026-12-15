
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./About.css";

function About() {
  const [activeFAQ, setActiveFAQ] = useState(null);

  const location = useLocation();

  // SCROLL TO TOP WHEN PAGE CHANGES
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    });
  }, [location.pathname]);

  const faqs = [
    {
      question: "What is Shree Sai Enterprise?",
      answer:
        "Shree Sai Enterprise is a pharmaceutical wholesale distribution company supplying medicines and healthcare products to medical stores, pharmacies and hospitals."
    },
    {
      question: "What products do you distribute?",
      answer:
        "We deal in pharmaceutical medicines and healthcare-related products for medical stores, pharmacies and healthcare businesses."
    },
    {
      question: "Who can purchase products from you?",
      answer:
        "Medical stores, pharmacies, hospitals and eligible healthcare businesses can contact us for wholesale product enquiries."
    },
    {
      question: "Do you provide wholesale pricing?",
      answer:
        "Yes, we provide wholesale pricing. Please contact our team for product availability, rates and order details."
    },
    {
      question: "Do you provide delivery services?",
      answer:
        "We aim to provide reliable and timely delivery services to our business customers, subject to location and order arrangements."
    },
    {
      question: "How can I contact Shree Sai Enterprise?",
      answer:
        "You can contact us through our Contact Us page for product enquiries, wholesale orders and other business-related questions."
    }
  ];

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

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

        <div className="about-medical-icon">
          <svg
            viewBox="0 0 300 100"
            className="heartbeat-line"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5 50 H65 L85 50 L105 20 L130 80 L155 10 L180 65 L200 50 H295"
              fill="none"
              stroke="#00A0A0"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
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

      {/* FAQ Section */}
      <section className="about-faq">

        <div className="faq-heading">
          <span>HAVE QUESTIONS?</span>
          <h2>Frequently Asked Questions</h2>
          <p>
            Find answers to common questions about our
            pharmaceutical wholesale and distribution services.
          </p>
        </div>

        <div className="faq-container">

          {faqs.map((faq, index) => (
            <div
              className={`faq-item ${
                activeFAQ === index ? "faq-active" : ""
              }`}
              key={index}
            >

              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
                aria-expanded={activeFAQ === index}
              >
                <span>{faq.question}</span>

                <span className="faq-icon">
                  {activeFAQ === index ? "−" : "+"}
                </span>
              </button>

              {activeFAQ === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}

            </div>
          ))}

        </div>

        <div className="faq-help">
          <h3>Still Have Questions?</h3>
          <p>Our team is happy to help you with your enquiries.</p>
          <Link to="/contact" className="faq-contact-btn">
            Ask Us →
          </Link>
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
          Get in Touch
        </Link>
      </section>

    </div>
  );
}

export default About;
