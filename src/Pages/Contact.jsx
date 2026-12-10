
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

  const [loading, setLoading] = useState(false);

  // HANDLE INPUT CHANGES
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  // SUBMIT ENQUIRY TO BACKEND + WHATSAPP
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    // Open a blank tab immediately to avoid popup blocking
    const whatsappTab = window.open("about:blank", "_blank");

    try {
      // STEP 1: SEND DATA TO PHP BACKEND
      const response = await fetch(
        "http://localhost/medical_backend/contact.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      // READ PHP RESPONSE
      const responseText = await response.text();

      console.log("Server Status:", response.status);
      console.log("PHP Response:", responseText);

      // CHECK EMPTY RESPONSE
      if (!responseText.trim()) {
        throw new Error(
          "PHP returned an empty response. Please check contact.php."
        );
      }

      // CONVERT RESPONSE INTO JSON
      let result;

      try {
        result = JSON.parse(responseText);
      } catch {
        throw new Error(
          "Invalid PHP response: " +
          responseText.substring(0, 300)
        );
      }

      // CHECK BACKEND SUCCESS
      if (!response.ok || !result.success) {
        throw new Error(
          result.message ||
          "Unable to save your enquiry."
        );
      }

      // STEP 2: CREATE WHATSAPP MESSAGE

      // WhatsApp number with India country code
      const whatsappNumber = "916353610732";

      const whatsappMessage = `
*New Enquiry - Shree Sai Enterprise*

*Customer Name:* ${formData.name}

*Email Address:* ${formData.email}

*Phone Number:* ${formData.phone}

*Message:*
${formData.message}

Thank you!
      `;

      // ENCODE WHATSAPP MESSAGE
      const encodedMessage = encodeURIComponent(whatsappMessage);

      // WHATSAPP URL
      const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

      // STEP 3: OPEN WHATSAPP AFTER DATABASE SUCCESS
      if (whatsappTab && !whatsappTab.closed) {
        whatsappTab.location.href = whatsappURL;
      } else {
        // Fallback if browser blocks the new tab
        window.location.href = whatsappURL;
      }

      // STEP 4: SUCCESS MESSAGE
      alert(
        "Your enquiry has been saved successfully! WhatsApp is opening. Please press Send to share your enquiry."
      );

      // STEP 5: CLEAR FORM
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: ""
      });

    } catch (error) {
      console.error("Contact Form Error:", error);

      // CLOSE BLANK WHATSAPP TAB IF BACKEND FAILS
      if (whatsappTab && !whatsappTab.closed) {
        whatsappTab.close();
      }

      if (error instanceof TypeError) {
        alert(
          "Unable to connect to PHP server.\n\n" +
          "Please check:\n" +
          "1. XAMPP Apache is running.\n" +
          "2. Your PHP file is inside htdocs/medical_backend.\n" +
          "3. Your PHP URL is correct.\n" +
          "4. CORS allows your React website origin."
        );
      } else {
        alert(error.message);
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="contact-page">

      {/* HERO SECTION */}
      <section className="contact-hero">

        <div className="contact-hero-overlay"></div>

        <div
          className="contact-floating-icons"
          aria-hidden="true"
        >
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

        <div
          className="contact-heartbeat"
          aria-hidden="true"
        >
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

      {/* CONTACT MAIN SECTION */}
      <section className="contact-container">

        {/* LEFT CONTACT INFORMATION */}
        <div className="contact-info">

          <span className="section-label">
            GET IN TOUCH
          </span>

          <h2>Let's Connect With Us</h2>

          <p className="contact-intro">
            Have questions about our pharmaceutical products
            or wholesale services? Contact our team.
            We will be happy to assist you.
          </p>

          {/* ADDRESS */}
          <div className="contact-item">

            <div className="contact-icon">📍</div>

            <div>
              <h3>Our Address</h3>
              <p>Siyapura, Raopura, Vadodara</p>
            </div>

          </div>

          {/* PHONE */}
          <div className="contact-item">

            <div className="contact-icon">📞</div>

            <div>
              <h3>Phone Number</h3>

              <a href="tel:8320026883">
                8320026883
              </a>
            </div>

          </div>

          {/* EMAIL */}
          <div className="contact-item">

            <div className="contact-icon">✉️</div>

            <div>
              <h3>Email Address</h3>

              <a href="mailto:shreesaienterprise22@gmail.com">
                shreesaienterprise22@gmail.com
              </a>
            </div>

          </div>

          {/* BUSINESS HOURS */}
          <div className="contact-item">

            <div className="contact-icon">🕒</div>

            <div>
              <h3>Business Hours</h3>
              <p>Monday - Saturday</p>
              <p>9:00 AM - 6:00 PM</p>
            </div>

          </div>

          {/* TRUST SECTION */}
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

        {/* RIGHT CONTACT FORM */}
        <div className="contact-form-box">

          <div className="form-heading">

            <span className="section-label">
              SEND AN ENQUIRY
            </span>

            <h2>Send Us a Message</h2>

            <p>
              Fill in the details below. We look forward
              to hearing from you.
            </p>

          </div>

          <form onSubmit={handleSubmit}>

            {/* NAME */}
            <div className="form-group">

              <label htmlFor="name">
                Your Name *
              </label>

              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                maxLength="100"
                required
              />

            </div>

            {/* EMAIL */}
            <div className="form-group">

              <label htmlFor="email">
                Email Address *
              </label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                maxLength="150"
                required
              />

            </div>

            {/* PHONE */}
            <div className="form-group">

              <label htmlFor="phone">
                Phone Number *
              </label>

              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                autoComplete="tel"
                pattern="[0-9+\\-\\s()]{7,20}"
                maxLength="20"
                required
              />

            </div>

            {/* MESSAGE */}
            <div className="form-group">

              <label htmlFor="message">
                Your Message *
              </label>

              <textarea
                id="message"
                name="message"
                placeholder="Write your enquiry or message here..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                maxLength="5000"
                required
              ></textarea>

            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="contact-submit-btn"
              disabled={loading}
            >

              {loading
                ? "Submitting..."
                : "Submit Enquiry"
              }

              {!loading && <span> →</span>}

            </button>

            <p className="form-note">
              Your enquiry will be saved in our database
              and can also be sent through WhatsApp.
            </p>

          </form>

        </div>

      </section>

      {/* BOTTOM SECTION */}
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
