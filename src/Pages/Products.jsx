
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Products.css";

// =====================================
// COMPANY AND PRODUCT DATA
// =====================================

const companies = [
  {
    id: 1,
    name: "Cipla",
    logo: "/cip.png",
    products: [
      {
        id: 1,
        name: "Cheston Cold",
        category: "Cough & Cold Medication",
        image: "/ches.png",
        composition:
          "Paracetamol, Phenylephrine HCl, Diphenhydramine HCl and Caffeine. Check the pack for strengths.",
        packaging: "Refer to actual product packaging.",
        mrp: "Refer to printed product packaging.",
        storage: "Follow the manufacturer's storage instructions."
      },
      {
        id: 2,
        name: "Azicip 100",
        category: "Azithromycin oral Suspension IP",
        image: "/azicip.png",
        composition:
          "Each 5 ml of oral suspension contains 100 mg of Azithromycin.",
        packaging: "15 ml bottle.",
        mrp: "Typically ranges from ₹45.19 to ₹52.03",
        storage:
          "Store the bottle in a cool, dry place at room temperature below 30°C, away from direct sunlight and moisture."
      },
      {
        id: 3,
        name: "Maxirich Capsule",
        category: "Multivitamin & multimineral nutritional supplement",
        image: "/max.png",
        composition:
          "Contains a blend of over 20 vitamins and minerals—including Vitamins A, B1, B2, B6, B12, C, D3, E, folic acid, niacinamide/nicotinamide, calcium pantothenate, calcium, phosphorus, magnesium, potassium, zinc, copper, manganese, iodine, and molybdenum.",
        packaging:
          "Strip of 10 softgel capsules and packs such as 3 x 10 capsules.",
        mrp: "Around ₹114.78–₹114.81 for a strip of 10 softgel capsules",
        storage:
          "Store in a cool, dry place away from direct sunlight; some listings specify keeping it dry below 25°C."
      },
      {
        id: 4,
        name: "Budecort",
        category: "Respiratory Care",
        image: "/products/cipla-budecort.png",
        composition: "Refer to the product label.",
        packaging: "Refer to actual product packaging.",
        mrp: "Refer to printed product packaging.",
        storage: "Follow the manufacturer's storage instructions."
      }
    ]
  },
  {
    id: 2,
    name: "Smart",
    logo: "/smart.png",
    products: [
      {
        id: 1,
        name: "Add Smart Product Name",
        category: "Add Product Category",
        image: "/products/smart-product.png",
        composition: "Add verified composition from the product label.",
        packaging: "Add actual packaging details.",
        mrp: "Refer to printed product packaging.",
        storage: "Follow the manufacturer's storage instructions."
      },
      {
        id: 2,
        name: "Azicip 100",
        category: "Azithromycin oral Suspension IP",
        image: "/.png",
        composition:
          "Each 5 ml of oral suspension contains 100 mg of Azithromycin.",
        packaging: "15 ml bottle.",
        mrp: "Typically ranges from ₹45.19 to ₹52.03",
        storage:
          "Store the bottle in a cool, dry place at room temperature below 30°C, away from direct sunlight and moisture."
      },
      {
        id: 3,
        name: "Foracort",
        category: "Respiratory Care",
        image: "/products/cipla-foracort.png",
        composition: "Refer to the product label.",
        packaging: "Refer to actual product packaging.",
        mrp: "Refer to printed product packaging.",
        storage: "Follow the manufacturer's storage instructions."
      },
      {
        id: 4,
        name: "Budecort",
        category: "Respiratory Care",
        image: "/products/cipla-budecort.png",
        composition: "Refer to the product label.",
        packaging: "Refer to actual product packaging.",
        mrp: "Refer to printed product packaging.",
        storage: "Follow the manufacturer's storage instructions."
      }
    ]
  },
  {
    id: 3,
    name: "Leeford",
    logo: "/leford.png",
    products: [
      {
        id: 1,
        name: "Add Leford Product Name",
        category: "Add Product Category",
        image: "/products/leford-product.png",
        composition: "Add verified composition from the product label.",
        packaging: "Add actual packaging details.",
        mrp: "Refer to printed product packaging.",
        storage: "Follow the manufacturer's storage instructions."
      }
    ]
  },
  {
    id: 4,
    name: "Intas",
    logo: "/intas.png",
    products: [
      {
        id: 1,
        name: "Looz",
        category: "Gastrointestinal Care",
        image: "/products/intas-looz.png",
        composition:
          "Lactulose. Check the pack for strength and full composition.",
        packaging: "Refer to actual product packaging.",
        mrp: "Refer to printed product packaging.",
        storage: "Follow the manufacturer's storage instructions."
      }
    ]
  }
];

// =====================================
// PRODUCT COMPONENT
// =====================================

function Product() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Open separate product details page
  const handleProductInfo = (company, product) => {
    setSelectedProduct({
      ...product,
      companyId: company.id,
      companyName: company.name
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Return to all products
  const handleBackToProducts = () => {
    setSelectedProduct(null);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // =====================================
  // SHOW ONLY SELECTED PRODUCT
  // =====================================

  if (selectedProduct) {
    return (
      <div className="products-page single-product-page">

        <section className="products-hero">
          <div className="products-hero-content">
            <span className="hero-label">
              SHREE SAI ENTERPRISE
            </span>

            <h1>
              Product <span>Information</span>
            </h1>

            <p>
              Complete information about our pharmaceutical products.
            </p>
          </div>
        </section>

        <section className="single-product-container">

          <button
            type="button"
            className="back-products-btn"
            onClick={handleBackToProducts}
          >
            ← Back to Products
          </button>

          <div className="single-product-card">

            {/* PRODUCT IMAGE */}
            <div className="single-product-image">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    "https://placehold.co/500x400/eaf6fb/087fbd?text=Product+Image";
                }}
              />
            </div>

            {/* PRODUCT INFORMATION */}
            <div className="single-product-info">

              <span className="single-product-label">
                PRODUCT DETAILS
              </span>

              <h2>{selectedProduct.name}</h2>

              <p className="single-product-company">
                Manufacturer: {selectedProduct.companyName}
              </p>

              <div className="single-product-divider" />

              <div className="single-product-details-list">

                <div className="single-product-detail">
                  <strong>Product Name</strong>
                  <span>{selectedProduct.name}</span>
                </div>

                <div className="single-product-detail">
                  <strong>Company</strong>
                  <span>{selectedProduct.companyName}</span>
                </div>

                <div className="single-product-detail">
                  <strong>Category</strong>
                  <span>{selectedProduct.category}</span>
                </div>

                <div className="single-product-detail">
                  <strong>Composition</strong>
                  <span>{selectedProduct.composition}</span>
                </div>

                <div className="single-product-detail">
                  <strong>Packaging</strong>
                  <span>{selectedProduct.packaging}</span>
                </div>

                <div className="single-product-detail">
                  <strong>MRP</strong>
                  <span>{selectedProduct.mrp}</span>
                </div>

                <div className="single-product-detail">
                  <strong>Storage</strong>
                  <span>{selectedProduct.storage}</span>
                </div>

              </div>

              <Link
                to="/contact"
                className="single-product-enquiry-btn"
              >
                Enquire About This Product →
              </Link>

            </div>
          </div>
        </section>

      </div>
    );
  }

  // =====================================
  // NORMAL PRODUCT LISTING PAGE
  // =====================================

  return (
    <div className="products-page">

      {/* HERO SECTION */}
      <section className="products-hero">
        <div className="products-hero-content">

          <span className="hero-label">
            SHREE SAI ENTERPRISE
          </span>

          <h1>
            Our Pharmaceutical
            <span> Companies</span>
          </h1>

          <p>
            Explore our pharmaceutical company partners
            and their product categories.
          </p>

        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="products-intro">

        <span className="section-label">
          OUR BUSINESS PARTNERS
        </span>

        <h2>Companies & Products</h2>

        <p>
          We showcase pharmaceutical products for
          medical stores, pharmacies and healthcare businesses.
        </p>

        <div className="company-count">

          <div>
            <h3>{companies.length}</h3>
            <p>Companies</p>
          </div>

          <div>
            <h3>
              {companies.reduce(
                (total, company) =>
                  total + company.products.length,
                0
              )}
            </h3>
            <p>Products</p>
          </div>

          <div>
            <h3>{companies.length}</h3>
            <p>Categories</p>
          </div>

        </div>
      </section>

      {/* COMPANY SECTIONS */}
      <section className="companies-section">

        {companies.map((company) => (

          <div className="company-section" key={company.id}>

            {/* COMPANY HEADER */}
            <div className="company-header">

              <div className="company-logo">

                <img
                  src={company.logo}
                  alt={`${company.name} logo`}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.nextSibling.style.display = "flex";
                  }}
                />

                <span className="logo-fallback">
                  {company.name.substring(0, 3).toUpperCase()}
                </span>

              </div>

              <div className="company-info">

                <span className="company-label">
                  PHARMACEUTICAL COMPANY
                </span>

                <h2>{company.name}</h2>

                <p>Explore our listed products</p>

              </div>

              <span className="product-count">
                {company.products.length} Products
              </span>

            </div>

            {/* PRODUCT CARDS */}
            <div className="company-products">

              {company.products.map((product) => (

                <div
                  className="company-product-card"
                  key={`${company.id}-${product.id}`}
                >

                  <div className="company-product-image">

                    <img
                      src={product.image}
                      alt={product.name}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src =
                          "https://placehold.co/400x300/eaf6fb/087fbd?text=Product+Image";
                      }}
                    />

                  </div>

                  <div className="company-product-content">

                    <span>{product.category}</span>

                    <h3>{product.name}</h3>

                    <div className="product-card-actions">

                      <button
                        type="button"
                        className="product-info-btn"
                        onClick={() =>
                          handleProductInfo(company, product)
                        }
                      >
                        Product Info →
                      </button>

                      <Link
                        to="/contact"
                        className="product-enquiry-btn"
                      >
                        Enquire Now →
                      </Link>

                    </div>

                  </div>

                </div>

              ))}

            </div>
          </div>

        ))}

      </section>

      {/* CONTACT SECTION */}
      <section className="products-contact">

        <h2>Looking for Pharmaceutical Products?</h2>

        <p>
          Contact Shree Sai Enterprise for product
          information, availability and wholesale enquiries.
        </p>

        <Link to="/contact" className="products-contact-btn">
          Get In Touch →
        </Link>

      </section>

    </div>
  );
}

export default Product;
