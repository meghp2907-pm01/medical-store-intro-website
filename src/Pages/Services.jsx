
import React from "react";
import { Link } from "react-router-dom";
import "./Services.css";

function Services() {
  return (
    <div className="services-page">

      {/* Services Hero Section */}
      <section className="services-hero">
        <h1>Our Services</h1>
        <p>
          Reliable Pharmaceutical Wholesale and Distribution Services
        </p>
      </section>

      {/* Introduction */}
      <section className="services-intro">
        <h2>What We Provide</h2>
        <p>
          Shree Sai Enterprise provides pharmaceutical wholesale
          distribution services to medical stores, pharmacies,
          hospitals and healthcare businesses. We focus on quality
          products, reliable supply and customer satisfaction.
        </p>
      </section>

      {/* Services Cards */}
      <section className="services-container">

        <div className="service-box">
          <div className="service-icon">💊</div>
          <h2>Medicine Wholesale</h2>
          <p>
            Wholesale supply of pharmaceutical medicines
            for medical stores and pharmacies.
          </p>
        </div>

        <div className="service-box">
          <div className="service-icon">🏥</div>
          <h2>Hospital Supply</h2>
          <p>
            Pharmaceutical product supply services
            for hospitals and healthcare institutions.
          </p>
        </div>

        <div className="service-box">
          <div className="service-icon">📦</div>
          <h2>Healthcare Products</h2>
          <p>
            Distribution of healthcare products and
            medical-related supplies.
          </p>
        </div>

        <div className="service-box">
          <div className="service-icon">🚚</div>
          <h2>Reliable Delivery</h2>
          <p>
            We aim to provide dependable and timely
            delivery to our business customers.
          </p>
        </div>

        <div className="service-box">
          <div className="service-icon">🤝</div>
          <h2>Customer Support</h2>
          <p>
            We provide helpful support for product
            enquiries and wholesale orders.
          </p>
        </div>

        <div className="service-box">
          <div className="service-icon">💰</div>
          <h2>Wholesale Pricing</h2>
          <p>
            Competitive wholesale pricing for
            pharmacies and medical retailers.
          </p>
        </div>

      </section>

      {/* Why Choose Our Services */}
      <section className="services-benefits">
        <h2>Why Choose Our Services?</h2>

        <div className="benefits-list">
          <p>✓ Quality-focused pharmaceutical distribution</p>
          <p>✓ Reliable wholesale supply</p>
          <p>✓ Customer-friendly service</p>
          <p>✓ Timely delivery support</p>
          <p>✓ Long-term business relationships</p>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="services-contact">
        <h2>Need Pharmaceutical Wholesale Services?</h2>
        <p>
          Contact Shree Sai Enterprise for product enquiries
          and wholesale business requirements.
        </p>

        <Link to="/contact" className="services-contact-btn">
          Contact Us →
        </Link>
      </section>

    </div>
  );
}

export default Services;
