
import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Home.css";

function Home() {
  const location = useLocation();

  // SCROLL TO TOP WHEN PAGE CHANGES
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    });
  }, [location.pathname]);

  const services = [
    {
      icon: "💊",
      title: "Medicine Wholesale",
      description:
        "Wholesale supply of pharmaceutical medicines to pharmacies and medical stores."
    },
    {
      icon: "🏥",
      title: "Hospital Supply",
      description:
        "Healthcare product supply support for hospitals and healthcare institutions."
    },
    {
      icon: "🚚",
      title: "Reliable Distribution",
      description:
        "Organised distribution services with a focus on dependable delivery."
    }
  ];

  const products = [
    { icon: "💊", title: "Tablets & Capsules" },
    { icon: "🧴", title: "Syrups & Suspensions" },
    { icon: "💉", title: "Injections" },
    { icon: "🩹", title: "Medical Supplies" },
    { icon: "🩺", title: "Healthcare Products" },
    { icon: "🧰", title: "First Aid Products" }
  ];

  return (
    <main className="home-page">

      {/* HERO SECTION */}
      <section className="home-hero">
        <div className="hero-background">
          <img
            src="/bg.png"
            alt="Pharmaceutical and healthcare products"
          />
        </div>

        <div className="hero-overlay"></div>

        <div className="hero-container">
          <div className="hero-content">
            <span className="hero-subtitle">
              YOUR TRUSTED PHARMACEUTICAL DISTRIBUTION
            </span>

            <h1>
              Quality Medicines.
              <span> Reliable Distribution.</span>
            </h1>

            <p>
              Welcome to Shree Sai Enterprise. We are committed to supplying
              quality pharmaceutical and healthcare products to medical stores,
              pharmacies and hospitals.
            </p>

            <div className="hero-buttons">
              <Link to="/products" className="hero-btn primary-btn">
                Explore Products →
              </Link>

              <Link to="/contact" className="hero-btn secondary-btn">
                Contact Us
              </Link>
            </div>

            <div className="hero-highlight">
              <span>✓</span>
              Trusted Pharmaceutical Distribution
            </div>
          </div>

          {/* HEALTHCARE BADGE */}
          <div className="healthcare-badge">
            <div className="badge-heart">+</div>
            <h3>Healthcare</h3>
            <p>Distribution</p>

            <svg viewBox="0 0 220 55" className="heartbeat-svg">
              <path
                d="M5 28 H55 L72 28 L88 7 L105 48 L123 17 L139 28 H215"
                className="heartbeat-line"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="home-trust">
        <div className="trust-item">
          <span>✓</span>
          Quality-Focused Supply
        </div>

        <div className="trust-item">
          <span>＋</span>
          Healthcare Products
        </div>

        <div className="trust-item">
          <span>↗</span>
          Reliable Service
        </div>

        <div className="trust-item">
          <span>♡</span>
          Customer Support
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="home-about section-padding">
        <div className="about-image">
          <img
            src="/hobg.png"
            alt="Modern pharmaceutical distribution environment"
          />

          <div className="about-image-label">
            <span>+</span>
            Healthcare Distribution
          </div>
        </div>

        <div className="about-content">
          <span className="section-tag">ABOUT OUR COMPANY</span>

          <h2>
            Your Partner in
            <span> Pharmaceutical Distribution</span>
          </h2>

          <p>
            Shree Sai Enterprise is a pharmaceutical wholesale distribution
            business focused on supplying medicines and healthcare products
            to medical stores, pharmacies and hospitals.
          </p>

          <p>
            We believe in quality-focused products, dependable service and
            building long-term relationships with our customers.
          </p>

          <Link to="/about" className="section-btn">
            Learn More About Us →
          </Link>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="home-services section-padding">
        <div className="section-heading">
          <span className="section-tag">WHAT WE DO</span>
          <h2>Our <span>Services</span></h2>
          <p>
            Supporting pharmacies, medical stores and healthcare institutions
            through pharmaceutical distribution services.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link to="/services">Learn More →</Link>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="home-products section-padding">
        <div className="section-heading">
          <span className="section-tag">OUR PRODUCT RANGE</span>
          <h2>Healthcare <span>Products</span></h2>
          <p>
            Explore the different categories of pharmaceutical and healthcare
            products available through our distribution business.
          </p>
        </div>

        <div className="product-grid">
          {products.map((product, index) => (
            <div className="product-card" key={index}>
              <div className="product-icon">{product.icon}</div>
              <h3>{product.title}</h3>
            </div>
          ))}
        </div>

        <div className="products-button">
          <Link to="/products" className="section-btn">
            View All Products →
          </Link>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="home-contact">
        <div className="contact-cta-content">
          <span className="section-tag">LET'S CONNECT</span>

          <h2>
            Looking for a Reliable
            <span> Pharmaceutical Distributor?</span>
          </h2>

          <p>
            Get in touch with Shree Sai Enterprise for pharmaceutical
            wholesale and distribution enquiries.
          </p>

          <Link to="/contact" className="contact-cta-btn">
            Get in Touch →
          </Link>
        </div>
      </section>

    </main>
  );
}

export default Home;
