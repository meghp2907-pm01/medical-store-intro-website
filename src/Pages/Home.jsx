import "./Home.css";
function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
    

          <h2>Your Trusted Pharmaceutical Distributor</h2>

          <p>
            quality pharmaceutical products and
            reliable wholesale distribution services.
            Our goal is to deliver genuine medicines safely
            and on time.
          </p>

          <div className="hero-buttons">
            <a href="/about" className="home-btn">
              Explore More
            </a>

            <a href="/contact" className="contact-btn">
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-us">
        <h2>Why Choose Shree Sai Enterprise?</h2>

        <div className="why-container">
          <div className="why-card">
            <h3>✓ Quality</h3>
            <p>Focus on quality pharmaceutical products.</p>
          </div>

          <div className="why-card">
            <h3>✓ Trust</h3>
            <p>Building long-term customer relationships.</p>
          </div>

          <div className="why-card">
            <h3>✓ Support</h3>
            <p>Customer-focused wholesale services.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="home-contact">
        <h2>Looking for a Trusted Medicine Supplier?</h2>

        <p>
          Contact Shree Sai Enterprise for
          pharmaceutical wholesale enquiries.
        </p>

        <a href="/contact" className="home-btn">
          Get in Touch
        </a>
      </section>

    </div>
  );
}

export default Home;
