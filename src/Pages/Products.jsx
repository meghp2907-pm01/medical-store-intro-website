
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Products.css";

// Each company has a different logo and one product.
// Verify the Smart and Leford product names before publishing.
const companies = [
  {
    id: 1,
    name: "Cipla",
    logo: "/cip.png",
    product: {
      id: 1,
      name: "Cheston Cold",
      category: "Cough & Cold medication",
      image: "/ches.png",
      composition: "Paracetamol (500 mg), Phenylephrine HCl (5 mg), Diphenhydramine HCl (25 mg), and Caffeine (30 mg).",
      packaging: "Strip of 10 tablets.",
      mrp: "₹72.36 (for 10 tablets).",
      storage: "Store below 25°C in a cool, dry place away from direct sunlight. Keep out of reach of children."
      
   }
  },
  {
    id: 2,
    name: "Smart",
    logo: "/logos/smart.png",
    product: {
      id: 1,
      name: "Add Smart Product Name",
      category: "Add Product Category",
      image: "/products/smart-product.png",
      composition: "Add verified composition from the product label.",
      packaging: "Add actual packaging details.",
      mrp: "Refer to printed product packaging.",
      storage: "Follow the manufacturer's storage instructions."
    }
  },
  {
    id: 3,
    name: "Leford",
    logo: "/logos/leford.png",
    product: {
      id: 1,
      name: "Add Leford Product Name",
      category: "Add Product Category",
      image: "/products/leford-product.png",
      composition: "Add verified composition from the product label.",
      packaging: "Add actual packaging details.",
      mrp: "Refer to printed product packaging.",
      storage: "Follow the manufacturer's storage instructions."
    }
  },
  {
    id: 4,
    name: "Intas",
    logo: "/logos/intas.png",
    product: {
      id: 1,
      name: "Looz",
      category: "Gastrointestinal Care",
      image: "/products/intas-looz.png",
      composition: "Lactulose. Check the actual pack for strength and full composition.",
      packaging: "Available pack sizes vary. Check the actual product pack.",
      mrp: "Refer to printed product packaging.",
      storage: "Follow the manufacturer's storage instructions."
    }
  }
];

function Product() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleProductInfo = (company, product) => {
    if (
      selectedProduct?.companyId === company.id &&
      selectedProduct?.id === product.id
    ) {
      setSelectedProduct(null);
    } else {
      setSelectedProduct({
        ...product,
        companyId: company.id,
        companyName: company.name
      });
    }
  };

  return (
    <div className="products-page">

      {/* Hero Section */}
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

          <Link to="/contact" className="products-hero-btn">
            Contact Us →
          </Link>
        </div>
      </section>

      {/* Introduction */}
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
            <h3>{companies.length}</h3>
            <p>Products</p>
          </div>
          <div>
            <h3>{companies.length}</h3>
            <p>Categories</p>
          </div>
        </div>
      </section>

      {/* Company Sections */}
      <section className="companies-section">

        {companies.map((company) => (
          <div className="company-section" key={company.id}>

            {/* Company Header */}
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

                <p>Explore our listed product</p>
              </div>

              <span className="product-count">
                1 Product
              </span>
            </div>

            {/* Single Product Card */}
            <div className="company-products">

              <div className="company-product-card">

                <div className="company-product-image">
                  <img
                    src={company.product.image}
                    alt={company.product.name}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        "https://placehold.co/400x300/eaf6fb/087fbd?text=Product+Image";
                    }}
                  />
                </div>

                <div className="company-product-content">

                  <span>{company.product.category}</span>

                  <h3>{company.product.name}</h3>

                  <div className="product-card-actions">

                    <button
                      type="button"
                      className="product-info-btn"
                      onClick={() =>
                        handleProductInfo(company, company.product)
                      }
                    >
                      {selectedProduct?.companyId === company.id
                        ? "Hide Info ↑"
                        : "Product Info →"}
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
            </div>

            {/* Separate Product Details Card */}
            {selectedProduct?.companyId === company.id && (
              <div className="product-details-card">

                <div className="details-header">
                  <span>PRODUCT DETAILS</span>
                  <h2>{selectedProduct.name}</h2>
                  <p>
                    Manufacturer: {selectedProduct.companyName}
                  </p>
                </div>

                <div className="details-grid">

                  <div className="detail-item">
                    <strong>Product Name</strong>
                    <p>{selectedProduct.name}</p>
                  </div>

                  <div className="detail-item">
                    <strong>Company</strong>
                    <p>{selectedProduct.companyName}</p>
                  </div>

                  <div className="detail-item">
                    <strong>Category</strong>
                    <p>{selectedProduct.category}</p>
                  </div>

                  <div className="detail-item">
                    <strong>Composition</strong>
                    <p>{selectedProduct.composition}</p>
                  </div>

                  <div className="detail-item">
                    <strong>Packaging</strong>
                    <p>{selectedProduct.packaging}</p>
                  </div>

                  <div className="detail-item">
                    <strong>MRP</strong>
                    <p>{selectedProduct.mrp}</p>
                  </div>

                  <div className="detail-item">
                    <strong>Storage</strong>
                    <p>{selectedProduct.storage}</p>
                  </div>

                </div>

                <Link
                  to="/contact"
                  className="details-enquiry-btn"
                >
                  Enquire About This Product →
                </Link>

              </div>
            )}

          </div>
        ))}

      </section>

      {/* Contact Section */}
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
