
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Contact.css";

// =====================================
// BACKEND CONFIGURATION
// =====================================

// Local XAMPP PHP backend
const API_URL = "http://localhost/medical_backend/contact.php";

// WhatsApp number with country code
const WHATSAPP_NUMBER = "919313479686";

function Contact() {
  const location = useLocation();

  // =====================================
  // SCROLL TO TOP WHEN PAGE OPENS
  // =====================================
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto"
    });
  }, [location.pathname]);

  // =====================================
  // ENQUIRY FORM STATE
  // =====================================
  const [showEnquiryForm, setShowEnquiryForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  // =====================================
  // HANDLE INPUT CHANGES
  // =====================================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    setErrorMessage("");
  };

  // =====================================
  // CLOSE ENQUIRY POPUP
  // =====================================
  const closeEnquiryForm = () => {
    if (loading) return;

    setShowEnquiryForm(false);
    setErrorMessage("");
  };

  // =====================================
  // SUBMIT ENQUIRY
  // SAVE TO DATABASE + OPEN WHATSAPP
  // =====================================
  const handleEnquirySubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const customerData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      message: formData.message.trim()
    };

    // FRONTEND VALIDATION
    if (
      !customerData.name ||
      !customerData.email ||
      !customerData.phone ||
      !customerData.message
    ) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    if (customerData.name.length > 100) {
      setErrorMessage("Name must not exceed 100 characters.");
      return;
    }

    if (customerData.email.length > 150) {
      setErrorMessage("Email must not exceed 150 characters.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerData.email)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (!/^[0-9+\-\s()]{7,20}$/.test(customerData.phone)) {
      setErrorMessage("Please enter a valid phone number.");
      return;
    }

    if (customerData.message.length > 5000) {
      setErrorMessage("Message must not exceed 5000 characters.");
      return;
    }

    setLoading(true);
    setErrorMessage("");

    // Open a blank tab during the user click.
    // This helps prevent browser popup blocking.
    const whatsappTab = window.open("about:blank", "_blank");

    try {
      // =====================================
      // STEP 1: SEND DATA TO PHP BACKEND
      // =====================================
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(customerData)
      });

      const responseText = await response.text();

      console.log("Server Status:", response.status);
      console.log("PHP Response:", responseText);

      if (!responseText.trim()) {
        throw new Error(
          "The PHP server returned an empty response. Please check contact.php."
        );
      }

      let result;

      try {
        result = JSON.parse(responseText);
      } catch (parseError) {
        console.error("PHP JSON Error:", parseError);

        throw new Error(
          "Invalid PHP response. Please check your contact.php file."
        );
      }

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to save your enquiry."
        );
      }

      // =====================================
      // STEP 2: CREATE WHATSAPP MESSAGE
      // =====================================
      const whatsappMessage = `
*New General Enquiry - Shree Sai Enterprise*

*Customer Name:* ${customerData.name}

*Email Address:* ${customerData.email}

*Phone Number:* ${customerData.phone}

*Message:*
${customerData.message}

Thank you!
      `;

      const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          whatsappMessage
        )}`;

      // =====================================
      // STEP 3: OPEN WHATSAPP
      // =====================================
      if (whatsappTab && !whatsappTab.closed) {
        whatsappTab.location.href = whatsappURL;
      } else {
        window.open(whatsappURL, "_blank", "noopener,noreferrer");
      }

      // =====================================
      // STEP 4: SUCCESS MESSAGE
      // =====================================
      alert(
        "Your enquiry has been saved successfully! Please press Send in WhatsApp."
      );

      // =====================================
      // STEP 5: RESET FORM
      // =====================================
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: ""
      });

      setShowEnquiryForm(false);
      setErrorMessage("");

    } catch (error) {
      console.error("Enquiry Submission Error:", error);

      // Close blank tab if submission fails
      if (whatsappTab && !whatsappTab.closed) {
        whatsappTab.close();
      }

      if (error instanceof TypeError) {
        setErrorMessage(
          "Unable to connect to the PHP server. Please check that Apache is running, the backend URL is correct, and CORS is configured."
        );
      } else {
        setErrorMessage(
          error.message || "Something went wrong. Please try again."
        );
      }

    } finally {
      setLoading(false);
    }
  };

  // =====================================
  // CONTACT PAGE UI
  // =====================================
  return (
    <main className="contact-page">

      {/* HERO SECTION */}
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

      {/* MAIN CONTACT SECTION */}
      <section className="contact-main-layout">

        {/* LEFT SIDE */}
        <div className="contact-left-section">

          <div className="contact-info">

            <span className="section-label">
              GET IN TOUCH
            </span>

            <h2>Reach Out to Us</h2>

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
                <p>
                  Shree Sai Enterprise, Siyapura, Raopura, Vadodara
                </p>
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

                <a href="mailto:2009shreesaient@gmail.com">
                  2009shreesaient@gmail.com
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

        </div>

        {/* RIGHT SIDE - GOOGLE MAP */}
        <div className="contact-right-section">

          <div className="map-heading">

            <span className="section-label">
              OUR LOCATION
            </span>

            <h2>Find Us on Map</h2>

            <p>
              Visit Shree Sai Enterprise at Siyapura,
              Raopura, Vadodara.
            </p>

          </div>

          <div className="contact-map-box">

            <iframe
              title="Shree Sai Enterprise Location"
              src="https://www.google.com/maps?q=Shree+Sai+Enterprise%2C+Raopura%2C+Vadodara&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>

          </div>

          {/* MAP ADDRESS */}
          <div className="map-address">

            <span>📍</span>

            <div>
              <h3>Shree Sai Enterprise</h3>
              <p>
                Shree Sai Enterprise, Siyapura, Raopura,
                Vadodara, Gujarat
              </p>
            </div>

          </div>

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

      {/* FLOATING CONTACT BUTTONS */}
      <div className="floating-contact-buttons">

        {/* ENQUIRE NOW */}
        <button
          type="button"
          className="floating-enquiry-btn"
          onClick={() => {
            setErrorMessage("");
            setShowEnquiryForm(true);
          }}
        >
          <span>Enquire Now</span>
          <span className="enquiry-icon">✉</span>
        </button>

        {/* WHATSAPP */}
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          className="floating-whatsapp-btn"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path
              fill="currentColor"
              d="M16 3C8.83 3 3 8.77 3 15.9c0 2.28.6 4.5 1.75 6.47L3 29l6.8-1.78a13.1 13.1 0 0 0 6.2 1.55h.01C23.17 28.77 29 23 29 15.9 29 8.77 23.17 3 16 3zm0 23.55c-1.94 0-3.84-.52-5.48-1.51l-.4-.24-4.04 1.06 1.08-3.93-.26-.41A10.65 10.65 0 0 1 5.25 15.9C5.25 10 10.08 5.2 16 5.2S26.75 10 26.75 15.9 21.92 26.55 16 26.55zm5.9-7.98c-.32-.16-1.9-.94-2.2-1.04-.3-.11-.51-.16-.73.16-.22.32-.84 1.04-1.03 1.25-.19.22-.38.24-.7.08-.33-.16-1.38-.5-2.63-1.59-.97-.85-1.62-1.9-1.81-2.22-.19-.32-.02-.5.14-.66.14-.14.32-.38.49-.57.16-.19.22-.32.32-.54.11-.22.06-.41-.03-.57-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.22 0-.57.08-.87.41-.3.32-1.14 1.11-1.14 2.7 0 1.59 1.17 3.12 1.33 3.34.16.21 2.3 3.5 5.58 4.9.78.34 1.39.54 1.86.69.78.24 1.49.21 2.05.13.63-.1 1.9-.78 2.17-1.53.27-.76.27-1.4.19-1.53-.08-.13-.3-.21-.62-.38z"
            />
          </svg>
        </a>

        {/* CALL NOW */}
        <a
          href="tel:8320026883"
          className="floating-call-btn"
          aria-label="Call Shree Sai Enterprise"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.56 3.57.56.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.24.19 2.45.56 3.57.11.36.02.76-.25 1.03l-2.19 2.19z"
            />
          </svg>
        </a>

      </div>

      {/* GENERAL ENQUIRY POPUP */}
      {showEnquiryForm && (

        <div
          className="enquiry-modal-overlay"
          onClick={closeEnquiryForm}
        >

          <div
            className="enquiry-modal"
            onClick={(e) => e.stopPropagation()}
          >

            {/* CLOSE BUTTON */}
            <button
              type="button"
              className="enquiry-close-btn"
              onClick={closeEnquiryForm}
              aria-label="Close enquiry form"
              disabled={loading}
            >
              ×
            </button>

            <span className="section-label">
              SHREE SAI ENTERPRISE
            </span>

            <h2>General Enquiry</h2>

            <p>
              Please fill in your details. Our team will be happy to assist you.
            </p>

            {/* ERROR MESSAGE */}
            {errorMessage && (
              <div
                role="alert"
                style={{
                  color: "#b42318",
                  background: "#fff1f0",
                  border: "1px solid #f5c2c0",
                  borderRadius: "8px",
                  padding: "10px",
                  marginBottom: "15px",
                  fontSize: "14px"
                }}
              >
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleEnquirySubmit}>

              {/* NAME */}
              <div className="form-group">

                <label htmlFor="enquiry-name">
                  Your Name *
                </label>

                <input
                  type="text"
                  id="enquiry-name"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  maxLength={100}
                  autoComplete="name"
                  required
                  disabled={loading}
                />

              </div>

              {/* EMAIL */}
              <div className="form-group">

                <label htmlFor="enquiry-email">
                  Email Address *
                </label>

                <input
                  type="email"
                  id="enquiry-email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  maxLength={150}
                  autoComplete="email"
                  required
                  disabled={loading}
                />

              </div>

              {/* PHONE */}
              <div className="form-group">

                <label htmlFor="enquiry-phone">
                  Phone Number *
                </label>

                <input
                  type="tel"
                  id="enquiry-phone"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  pattern="[0-9+\-\s()]{7,20}"
                  maxLength={20}
                  autoComplete="tel"
                  required
                  disabled={loading}
                />

              </div>

              {/* MESSAGE */}
              <div className="form-group">

                <label htmlFor="enquiry-message">
                  Your Message *
                </label>

                <textarea
                  id="enquiry-message"
                  name="message"
                  placeholder="Write your general enquiry here..."
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  maxLength={5000}
                  required
                  disabled={loading}
                ></textarea>

              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="enquiry-submit-btn"
                disabled={loading}
              >
                {loading ? "Submitting..." : "Submit Enquiry →"}
              </button>

            </form>

          </div>

        </div>

      )}

    </main>
  );
}

export default Contact;
