
import React from "react";
import "./Contact.css";

function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your enquiry has been submitted.");
  };

  return (
    <section className="contact-page">

      {/* Header */}

      <div className="contact-banner">
        <h1>Contact Shree Sai Enterprise</h1>
        <p>
          We are here to help you with pharmaceutical
          products and distribution enquiries.
        </p>
      </div>

      {/* Contact Information */}

      <div className="contact-container">

        <div className="contact-info">

          <h2>Get In Touch</h2>

          <p>
            Have questions about our pharmaceutical
            products or distribution services?
            Contact our team for assistance.
          </p>

          <div className="info-box">
            <span>📍</span>
            <div>
              <h3>Address</h3>
              <p>Siyapura raopura, Vadodara, Gujarat</p>
            </div>
          </div>

          <div className="info-box">
            <span>📞</span>
            <div>
              <h3>Phone Number</h3>
              <p>+91 8320026883</p>
            </div>
          </div>

          <div className="info-box">
            <span>✉️</span>
            <div>
              <h3>Email Address</h3>
              <p>shreesai28@gmail.com</p>
            </div>
          </div>

          <div className="info-box">
            <span>🏥</span>
            <div>
              <h3>Shop Open</h3>
              <p>Monday - Saturday</p>
              <p>8:00 AM - 7:00 PM</p>
            </div>
          </div>

        </div>

        {/* Contact Form */}

        <div className="contact-form">

          <h2>Send Us An Enquiry</h2>

          <p>
            Fill out the form below and our team
            will get in touch with you.
          </p>

          <form onSubmit={handleSubmit}>

            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              required
            />

            <label>Phone Number</label>
            <input
              type="tel"
              placeholder="Enter your phone number"
              required
            />
            <label>Your Message</label>
            <textarea
              rows="5"
              placeholder="Write your message here..."
              required
            ></textarea>

            <button type="submit">
              Submit Enquiry
            </button>

          </form>

        </div>

      </div>

      {/* Bottom Section */}

      <div className="contact-bottom">
        <h2>Your Trusted Healthcare Distribution Partner</h2>

        <p>
          Shree Sai Enterprise is committed to providing
          professional pharmaceutical distribution services.
          We value your trust and look forward to connecting
          with you.
        </p>
      </div>

    </section>
  );
}

export default Contact;
