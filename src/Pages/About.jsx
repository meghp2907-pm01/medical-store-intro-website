import "./About.css";

function About() {
  return (
    <section className="about">

      <div className="about-header">
        <h1>About Us</h1>
        <p>Your Trusted Healthcare Partner</p>
      </div>

      <div className="about-content">
        <h2>Welcome to Shree Sai Enterprise</h2>

        <p>
          Welcome to Shree Sai Enterprise, your trusted
          pharmaceutical distributor. We are committed
          to providing quality healthcare products and
          pharmaceutical solutions.
        </p>

        <p>
          Our company focuses on supplying genuine
          medicines, healthcare products and medical
          essentials to medical stores, hospitals and
          healthcare professionals.
        </p>

        <p>
          We believe that good health is the foundation
          of a happy life. Our aim is to make quality
          healthcare products easily accessible to
          everyone through reliable distribution services.
        </p>
      </div>

      <div className="about-boxes">

        <div className="about-card">
          <h2>Our Mission</h2>
          <p>
            Our mission is to provide quality pharmaceutical
            products with reliable service, affordable
            solutions and timely delivery.
          </p>
        </div>

        <div className="about-card">
          <h2>Our Vision</h2>
          <p>
            Our vision is to become a trusted pharmaceutical
            distribution company by maintaining quality,
            honesty and customer satisfaction.
          </p>
        </div>

        <div className="about-card">
          <h2>Our Values</h2>
          <p>
            We believe in trust, quality, responsibility,
            transparency and building long-term relationships
            with our customers.
          </p>
        </div>

      </div>

      <div className="why-us">
        <h2>Why Choose Us?</h2>

        <ul>
          <li>Quality Generic products</li>
          <li>Reliable distribution services</li>
          <li>Customer-friendly support</li>
          <li>Timely and safe delivery</li>
        </ul>
      </div>

      <div className="about-footer">
        <h2>Your Health, Our Priority</h2>
        <p>
          Shree Sai Enterprise is dedicated to supporting
          better healthcare through quality pharmaceutical
          distribution and trusted customer service.
        </p>
      </div>

    </section>
  );
}

export default About;
