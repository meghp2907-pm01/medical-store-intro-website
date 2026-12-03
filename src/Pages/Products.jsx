import React from "react";
import { Link } from "react-router-dom";
import "./Products.css";

function Product() {

  const products = [
    {
      id: 1,
      name: "Tablets & Capsules",
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600",
      description:
        "Wide range of pharmaceutical tablets and capsules for pharmacies and medical stores.",
      tag: "Pharmaceutical"
    },
    {
      id: 2,
      name: "Syrups & Suspensions",
      image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=600",
      description:
        "Quality liquid medicines and pharmaceutical suspensions for healthcare requirements.",
      tag: "Liquid Medicines"
    },
    {
      id: 3,
      name: "Injections",
      image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600",
      description:
        "Pharmaceutical injectable products supplied to eligible healthcare providers.",
      tag: "Healthcare"
    },
    {
      id: 4,
      name: "Medical Supplies",
      image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=600",
      description:
        "Essential medical supplies and healthcare products for professional use.",
      tag: "Medical Essentials"
    },
    {
      id: 5,
      name: "Healthcare Products",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600",
      description:
        "Healthcare and wellness products for pharmacies and medical stores.",
      tag: "Healthcare"
    },
    {
      id: 6,
      name: "First Aid Products",
      image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=600",
      description:
        "First aid essentials and basic medical care products for healthcare needs.",
      tag: "First Aid"
    },
    {
      id: 7,
      name: "Surgical Products",
      image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=600",
      description:
        "Selected surgical and medical-use products for eligible healthcare businesses.",
      tag: "Surgical"
    },
    {
      id: 8,
      name: "Personal Care Products",
      image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600",
      description:
        "Personal hygiene and daily care products for retail pharmacies.",
      tag: "Personal Care"
    },
    {
      id: 9,
      name: "Medical Equipment",
      image: "https://images.unsplash.com/photo-1583912267550-d6c2e9b7d7e0?w=600",
      description:
        "Selected medical equipment and healthcare accessories for professional use.",
      tag: "Equipment"
    }
  ];

  return (
    <div className="products-page">

      {/* Hero Section */}
      <section className="products-hero">
        <div className="products-hero-content">

          <span className="hero-label">
            SHREE SAI ENTERPRISE
          </span>

          <h1>
            Our Pharmaceutical <br />
            <span>Products</span>
          </h1>

          <p>
            Your trusted partner for quality pharmaceutical
            and healthcare product distribution.
            Serving medical stores, pharmacies and hospitals.
          </p>

          <Link to="/contact" className="products-hero-btn">
            Enquire About Products →
          </Link>

        </div>
      </section>

      {/* Introduction Section */}
      <section className="products-intro">

        <span className="section-label">
          OUR PRODUCT RANGE
        </span>

        <h2>Explore Our Product Categories</h2>

        <p>
          Shree Sai Enterprise is dedicated to pharmaceutical
          wholesale and distribution. We offer a range of
          pharmaceutical and healthcare product categories
          to meet the requirements of medical stores,
          pharmacies and eligible healthcare institutions.
        </p>

      </section>

      {/* Product Cards */}
      <section className="products-container">

        {products.map((product) => (

          <div className="product-card" key={product.id}>

            <div className="product-image">

              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    "https://placehold.co/600x400/eaf7ff/087fbd?text=Medical+Products";
                }}
              />

              <span className="product-tag">
                {product.tag}
              </span>

            </div>

            <div className="product-content">

              <h3>{product.name}</h3>

              <p>{product.description}</p>

              <Link
                to="/contact"
                className="product-btn"
              >
                Product Enquiry <span>→</span>
              </Link>

            </div>

          </div>

        ))}

      </section>

      {/* Quality Section */}
      <section className="product-quality">

        <div className="quality-heading">

          <span className="section-label">
            OUR COMMITMENT
          </span>

          <h2>Why Choose Shree Sai Enterprise?</h2>

          <p>
            We believe in building strong relationships
            through responsible pharmaceutical distribution
            and dependable customer service.
          </p>

        </div>

        <div className="quality-features">

          <div className="quality-card">
            <div className="quality-icon">💊</div>
            <h3>Quality Products</h3>
            <p>
              Focus on genuine pharmaceutical products
              from appropriate sources.
            </p>
          </div>

          <div className="quality-card">
            <div className="quality-icon">📦</div>
            <h3>Safe Handling</h3>
            <p>
              Careful storage and handling according
              to applicable product requirements.
            </p>
          </div>

          <div className="quality-card">
            <div className="quality-icon">🚚</div>
            <h3>Reliable Distribution</h3>
            <p>
              Dedicated wholesale distribution support
              for our business customers.
            </p>
          </div>

          <div className="quality-card">
            <div className="quality-icon">🤝</div>
            <h3>Customer Support</h3>
            <p>
              Helpful assistance with product enquiries
              and availability information.
            </p>
          </div>

        </div>

      </section>

      {/* Wholesale Section */}
      <section className="wholesale-section">

        <div className="wholesale-content">

          <div>
            <span className="section-label">
              WHOLESALE DISTRIBUTION
            </span>

            <h2>
              Your Reliable Pharmaceutical
              Distribution Partner
            </h2>

            <p>
              Looking for pharmaceutical products for
              your medical store, pharmacy or healthcare
              business? Connect with Shree Sai Enterprise
              for product information, availability
              and wholesale enquiries.
            </p>

            <Link to="/contact" className="wholesale-btn">
              Contact Us →
            </Link>
          </div>

          <div className="wholesale-highlight">
            <span>🏥</span>
            <h3>For Healthcare Businesses</h3>
            <p>
              Supporting medical stores, pharmacies
              and eligible healthcare institutions.
            </p>
          </div>

        </div>

      </section>

      {/* Contact Section */}
      <section className="products-contact">

        <h2>Need Information About Our Products?</h2>

        <p>
          Contact us today for product details,
          availability and wholesale enquiries.
        </p>

        <Link to="/contact" className="products-contact-btn">
          Get In Touch →
        </Link>

      </section>

    </div>
  );
}

export default Product;