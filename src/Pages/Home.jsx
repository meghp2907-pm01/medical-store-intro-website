import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

// Animated Heartbeat Component
function Heartbeat() {
  return (
    <svg
      className="heartbeat-icon"
      viewBox="0 0 180 90"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="heartbeat-line"
        d="M5 45 H45 L60 45 L75 12 L92 78 L110 30 L122 45 H175"
      />
    </svg>
  );
}

function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-background">
          <img
            src="/medical-store.png"
            alt="Medical store with pharmaceutical products"
          />
        </div>

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <h4 className="hero-subtitle">
            Trusted Partner in Healthcare
          </h4>

          <h1>
            Your Trusted <br />
            <span>Pharmaceutical Distributor</span>
          </h1>

          <p>
            Quality pharmaceutical products and reliable
            wholesale distribution services. Our goal is to
            deliver genuine medicines safely and on time.
          </p>

          <div className="hero-buttons">
            <Link to="/services" className="explore-btn">
              💊 Explore Our Services →
            </Link>

            <Link to="/contact" className="contact-btn">
              ✉ Contact Us →
            </Link>
          </div>
        </div>

        <div className="healthcare-badge">
          <Heartbeat />
          <div className="badge-icons">💊 🩺 💉</div>
          <h3>Healthcare</h3>
          <p>Quality & Trust</p>
        </div>

      </section>

      {/* Features Section */}
      <section className="features">

        <div className="feature">
          <span>🛡️</span>
          <div>
            <h3>Quality</h3>
            <p>Quality pharmaceutical products.</p>
          </div>
        </div>

        <div className="feature">
          <span>🤝</span>
          <div>
            <h3>Trust</h3>
            <p>Building long-term relationships.</p>
          </div>
        </div>

        <div className="feature">
          <span>🎧</span>
          <div>
            <h3>Support</h3>
            <p>Customer-focused wholesale services.</p>
          </div>
        </div>

        <div className="feature">
          <span>🚚</span>
          <div>
            <h3>On-Time Delivery</h3>
            <p>Reliable and timely delivery.</p>
          </div>
        </div>

      </section>

      {/* About Section */}
      <section className="about-home">

        <div className="about-image">
          <Heartbeat />
          <h2>Healthcare Distribution</h2>
          <p>Serving with Quality and Trust</p>
        </div>

        <div className="about-content">
          <h2>Why Choose Shree Sai Enterprise?</h2>

          <p>
            We are committed to providing quality
            pharmaceutical products and dependable
            wholesale distribution services.
          </p>

          <ul>
            <li>✓ Wide range of genuine medicines</li>
            <li>✓ Competitive wholesale prices</li>
            <li>✓ Reliable and timely delivery</li>
            <li>✓ Dedicated customer support</li>
          </ul>

          <Link to="/about" className="learn-btn">
            Learn More →
          </Link>
        </div>

      </section>

      {/* Services Section */}
      <section className="home-services">

        <h2>Our Services</h2>

        <p className="section-description">
          We provide comprehensive pharmaceutical
          distribution services to meet your business needs.
        </p>

        <div className="service-cards">

          <div className="service-card">
            <span>💊</span>
            <h3>Pharmaceutical Distribution</h3>
            <p>
              Wholesale pharmaceutical products for
              medical stores and pharmacies.
            </p>
          </div>

          <div className="service-card">
            <span>🏥</span>
            <h3>Hospital & Retail Supply</h3>
            <p>
              Reliable medicine supply for hospitals
              and retail medical stores.
            </p>
          </div>

          <div className="service-card">
            <span>📦</span>
            <h3>Healthcare Products</h3>
            <p>
              Distribution of healthcare and
              medical-related products.
            </p>
          </div>

        </div>
      </section>

      {/* Contact Banner */}
      <section className="home-contact">

        <div>
          <h2>Looking for a Trusted Medicine Supplier?</h2>
          <p>
            Contact Shree Sai Enterprise for pharmaceutical
            wholesale enquiries.
          </p>
        </div>

        <Link to="/contact" className="get-touch-btn">
          Get in Touch →
        </Link>

      </section>

    </div>
  );
}

export default Home;