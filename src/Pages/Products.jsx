
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Products.css";

function Product() {

  const [searchTerm, setSearchTerm] = useState("");

  const products = [
    {
      id: 1,
      name: "Tablets & Capsules",
      image: "/tablets2.png",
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
      name: "Healthcare Products",
      image: "/p3.png",
      description:
        "Healthcare and wellness products for pharmacies and medical stores.",
      tag: "Healthcare"
    },
    {
      id: 4,
      name: "First Aid Products",
      image: "/p1.png",
      description:
        "First aid essentials and basic medical care products for healthcare needs.",
      tag: "First Aid"
    },
    {
      id: 5,
      name: "Surgical Products",
      image: "/p2.png",
      description:
        "Selected surgical and medical-use products for eligible healthcare businesses.",
      tag: "Surgical"
    },
    {
      id: 6,
      name: "Personal Care Products",
      image: "/sof.png",
      description:
        "Personal hygiene and daily care products for retail pharmacies.",
      tag: "Personal Care"
    }
  ];

  // PRODUCT SEARCH FILTER

  const filteredProducts = products.filter((product) =>
    (
      product.name +
      " " +
      product.tag +
      " " +
      product.description
    )
      .toLowerCase()
      .includes(searchTerm.toLowerCase().trim())
  );

  return (
    <div className="products-page">

      {/* HERO SECTION */}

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

      {/* INTRODUCTION SECTION */}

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

      {/* PRODUCT SEARCH BAR */}

      <section className="product-search-section">

        <div className="product-search-box">

          <span className="search-icon">
            🔍
          </span>

          <input
            type="text"
            placeholder="Search medicines, healthcare, surgical products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search product categories"
          />

          {searchTerm && (
            <button
              className="clear-search"
              type="button"
              onClick={() => setSearchTerm("")}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}

        </div>

        <p className="search-result">
          Showing {filteredProducts.length} of {products.length} product categories
        </p>

      </section>

      {/* PRODUCT CARDS */}

      <section className="products-container">

        {filteredProducts.length > 0 ? (

          filteredProducts.map((product) => (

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

          ))

        ) : (

          <div className="no-products">

            <span>🔍</span>

            <h3>No Products Found</h3>

            <p>
              Sorry, we couldn't find any matching products.
              Try another search keyword.
            </p>

            <button
              type="button"
              onClick={() => setSearchTerm("")}
            >
              Show All Products
            </button>

          </div>

        )}

      </section>

      {/* QUALITY SECTION */}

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

      {/* WHOLESALE SECTION */}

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

      {/* CONTACT SECTION */}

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
