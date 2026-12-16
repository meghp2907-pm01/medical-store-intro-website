
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Products.css";
import { apiFetch } from "../lib/api";

// =====================================
// COMPANY AND PRODUCT DATA (fallback)
// =====================================
// Used only when the PHP backend is unreachable (e.g. static hosting
// without XAMPP). Normally the live data comes from products.php /
// companies.php so products added in the admin panel appear here.

const fallbackCompanies = [
  {
    id: 1,
    name: "Cipla",
    logo: "/cip.png",
    products: [
      {
        id: 1,
        name: "Cheston Cold Tablet",
        content: "Paracetamol (500 mg), Phenylephrine Hydrochloride (5 mg), Caffeine (30 mg), and Diphenhydramine Hydrochloride (25 mg).",
        image: "/chest.png",
        packaging: "25*10 tablets in a box.",
        mrp: "₹50.00 per strip of 10 tablets.",
        storage: "Store in a cool, dry place below 30°C, away from direct sunlight and moisture. Keep out of reach of children."
      },
      {
        id: 2,
        name: "Montecip LC Junior syrup",
        content: "Montelukast (4 mg) and Levocetirizine (2.5 mg) per 5 ml.",
        image: "/mont.png",
        packaging: "60 ml bottle.",
        mrp: "₹144.24",
        storage: "Store below 30°C in a cool, dry place."
      },
      {
        id: 3,
        name: "Maxirich Capsule",
        content: "A blend of vitamins, minerals, and lecithin.",
        image: "/maxir.png",
        packaging: "Strip of 10 softgel capsules and packs such as 3 x 10 capsules.",
        mrp: "Around ₹114.78–₹114.81 for a strip of 10 softgel capsules.",
        storage: "Store in a cool, dry place away from direct sunlight."
      },
      {
        id: 4,
        name: "Cipcal D3 Granules",
        content: "Cholecalciferol (Vitamin D3) 60,000 IU.",
        image: "/ci.png",
        packaging: "10*10*1 g sachets in a box.",
        mrp: "Around ₹36.29–₹36.52 per 1 g sachet.",
        storage: "Store protected from light and moisture below 30°C."
      }
    ]
  },

  {
    id: 2,
    name: "Smart",
    logo: "/smart1.png",
    products: [
      {
        id: 1,
        name: "Dolofresh Tablet",
        content: "Aceclofenac (100 mg) and Paracetamol (325 mg).",
        image: "/do.png",
        packaging: "30*10 tablets in a box.",
        mrp: "₹46.00 per strip of 10 tablets.",
        storage: "Store in a cool, dry, and dark place below 25°C to 30°C."
      },
      {
        id: 2,
        name: "D-Fresh Tablet",
        content: "Diclofenac (50 mg) and Paracetamol (325 mg).",
        image: "/dfr.png",
        packaging: "25*2*10 tablets in a box.",
        mrp: "₹26.25 per strip of 10 tablets.",
        storage: "Store below 30°C in a dry place."
      },
      {
        id: 3,
        name: "Orasmuth Gel",
        content: "Lidocaine (Lignocaine) 2%, Chlorhexidine Gluconate 1%, Metronidazole 1%.",
        image: "/or.png",
        packaging: "25*15gm in a box.",
        mrp: "₹70",
        storage: "Store in a cool, dry place below 30°C."
      },
      {
        id: 4,
        name: "Neosmart Powder",
        content: "Neomycin (5 mg), Bacitracin (250 units/IU), and Sulphacetamide (60 mg).",
        image: "/ne.png",
        packaging: "24*10 gm in a box.",
        mrp: "₹60.00 per 10 gm tube.",
        storage: "Store below 30°C in a safe, dry place."
      }
    ]
  },

  {
    id: 3,
    name: "Intas",
    logo: "/intas.png",
    products: [
      {
        id: 1,
        name: "Montas - L Tablet",
        content: "5 mg Levocetirizine + 10 mg Montelukast.",
        image: "/mo.png",
        packaging: "30*1*10 tablets in a box.",
        mrp: "₹183.28 per strip of 10 tablets.",
        storage: "Refer to actual product packaging."
      },
      {
        id: 2,
        name: "OFLOTAS-OZ Tablet",
        content: "Ofloxacin (200 mg) and Ornidazole (500 mg).",
        image: "/of.png",
        packaging: "20*10 tablets in a box.",
        mrp: "₹145.31 per strip of 10 tablets.",
        storage: "Store below 30°C in a cool, dry place."
      },
      {
        id: 3,
        name: "THROMBOTAS Ointment",
        content: "Heparin (50 IU) and Benzyl Nicotinate (2 mg).",
        image: "/thr.png",
        packaging: "20*20gm in a box.",
        mrp: "₹115.31 per 20 gm tube.",
        storage: "Store in a cool, dry place below 30°C."
      },
      {
        id: 4,
        name: "Sucratas - O Syrup",
        content: "Sucralfate (typically 1000 mg / 1 g) and Oxetacaine.",
        image: "/suc.png",
        packaging: "6*200ml bottles in a pack.",
        mrp: "₹349 for 200 ml packs.",
        storage: "Store at room temperature away from direct heat and sunlight."
      }
    ]
  }
];

// Map backend rows ({ name, company, composition, packaging, mrp,
// storage, image_url } + companies { name, logo_url }) into the shape
// this page renders, grouping products under their company.
function groupByCompany(products, companyRows) {
  const logoByName = new Map(
    (companyRows || []).map((c) => [
      String(c.name || "").trim().toLowerCase(),
      c.logo_url || ""
    ])
  );

  const groups = new Map();

  for (const product of products || []) {
    const companyName = String(product.company || "").trim() || "Other";

    if (!groups.has(companyName)) {
      groups.set(companyName, {
        id: companyName,
        name: companyName,
        logo: logoByName.get(companyName.toLowerCase()) || "",
        products: []
      });
    }

    groups.get(companyName).products.push({
      id: product.id,
      name: product.name || "",
      content: product.composition || "",
      image: product.image_url || "",
      packaging: product.packaging || "-",
      mrp:
        product.mrp !== null && product.mrp !== "" && !Number.isNaN(Number(product.mrp))
          ? `₹${Number(product.mrp).toFixed(2)}`
          : "-",
      storage: product.storage || "-"
    });
  }

  return [...groups.values()].sort((a, b) =>
    a.name.localeCompare(b.name)
  );
}

// =====================================
// PRODUCT COMPONENT
// =====================================

function Product() {
  const location = useLocation();

  // Scroll to the top whenever the Products page opens.
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    });
  }, [location.pathname]);

  const [companies, setCompanies] = useState(fallbackCompanies);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Load live products/companies from the backend (admin edits show up
  // here immediately). Any failure keeps the bundled fallback data.
  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const [productsData, companiesData] = await Promise.all([
          apiFetch("products.php"),
          apiFetch("companies.php").catch(() => ({ companies: [] }))
        ]);

        const grouped = groupByCompany(
          productsData.products,
          companiesData.companies
        );

        if (active && grouped.length > 0) {
          setCompanies(grouped);
        }
      } catch (error) {
        // Backend unreachable / no live data: keep fallbackCompanies.
        console.warn("Products API unavailable, using fallback data:", error.message);
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  // ENQUIRY FORM STATE
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [enquiryProduct, setEnquiryProduct] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");

  // WHATSAPP NUMBER
  const whatsappNumber = "919313479686";

  // =====================================
  // SEARCH FILTER
  // =====================================

  const filteredCompanies = companies
    .map((company) => ({
      ...company,
      products: company.products.filter((product) => {
        const search = searchTerm.toLowerCase().trim();

        return (
          product.name.toLowerCase().includes(search) ||
          product.content.toLowerCase().includes(search) ||
          company.name.toLowerCase().includes(search)
        );
      })
    }))
    .filter((company) => company.products.length > 0);

  const totalFilteredProducts = filteredCompanies.reduce(
    (total, company) => total + company.products.length,
    0
  );

  // =====================================
  // OPEN PRODUCT INFORMATION
  // =====================================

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

  // =====================================
  // OPEN ENQUIRY FORM
  // =====================================

  const handleOpenEnquiry = (product) => {
    setEnquiryProduct(product.name);
    setCustomerName("");
    setCustomerPhone("");
    setShowEnquiry(true);
  };

  // =====================================
  // CLOSE ENQUIRY FORM
  // =====================================

  const handleCloseEnquiry = () => {
    setShowEnquiry(false);
  };

  // =====================================
  // SEND ENQUIRY TO WHATSAPP
  // =====================================

  const handleWhatsAppEnquiry = (e) => {
    e.preventDefault();

    const message =
      `Hello Shree Sai Enterprise,\n\n` +
      `I want to enquire about the following product.\n\n` +
      `Customer Name: ${customerName}\n` +
      `Contact Number: ${customerPhone}\n` +
      `Product Name: ${enquiryProduct}\n\n` +
      `Please share the product availability and details.\n\n` +
      `Thank you.`;

    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    setShowEnquiry(false);
    setCustomerName("");
    setCustomerPhone("");
    setEnquiryProduct("");
  };

  // =====================================
  // BACK TO PRODUCT LIST
  // =====================================

  const handleBackToProducts = () => {
    setSelectedProduct(null);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // =====================================
  // ENQUIRY MODAL
  // =====================================

  function renderEnquiryModal() {
    return (
      <div
        className="enquiry-modal-overlay"
        onClick={handleCloseEnquiry}
      >
        <div
          className="enquiry-modal"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className="enquiry-modal-close"
            onClick={handleCloseEnquiry}
            aria-label="Close enquiry form"
          >
            ×
          </button>

          <div className="enquiry-modal-icon">
            💬
          </div>

          <span className="enquiry-modal-label">
            PRODUCT ENQUIRY
          </span>

          <h2>Send Your Enquiry</h2>

          <p className="enquiry-modal-description">
            Enter your details. We will receive your enquiry directly on WhatsApp.
          </p>

          <form onSubmit={handleWhatsAppEnquiry}>

            <div className="enquiry-form-group">
              <label htmlFor="customerName">
                Customer Name *
              </label>

              <input
                type="text"
                id="customerName"
                placeholder="Enter your name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                maxLength="100"
                required
              />
            </div>

            <div className="enquiry-form-group">
              <label htmlFor="customerPhone">
                Contact Number *
              </label>

              <input
                type="tel"
                id="customerPhone"
                placeholder="Enter your contact number"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                pattern="[0-9+\-\s()]{7,20}"
                maxLength="20"
                required
              />
            </div>

            <div className="enquiry-form-group">
              <label htmlFor="enquiryProduct">
                Product Name
              </label>

              <input
                type="text"
                id="enquiryProduct"
                value={enquiryProduct}
                readOnly
              />
            </div>

            <button
              type="submit"
              className="whatsapp-enquiry-btn"
            >
              <span>✆</span> Send Enquiry on WhatsApp
            </button>

          </form>

          <p className="enquiry-modal-note">
            Your WhatsApp app will open with your enquiry message.
          </p>
        </div>
      </div>
    );
  }

  // =====================================
  // SELECTED PRODUCT DETAILS PAGE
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
                  <strong>Content</strong>
                  <span>{selectedProduct.content}</span>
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

              <button
                type="button"
                className="single-product-enquiry-btn"
                onClick={() => handleOpenEnquiry(selectedProduct)}
              >
                Enquire About This Product →
              </button>

            </div>
          </div>
        </section>

        {showEnquiry && renderEnquiryModal()}

      </div>
    );
  }

  // =====================================
  // PRODUCT LISTING PAGE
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
            and their products.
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
                (total, company) => total + company.products.length,
                0
              )}
            </h3>
            <p>Products</p>
          </div>

        </div>

      </section>

      {/* SEARCH BAR */}
      <section className="product-search-section">

        <div className="product-search-box">

          <span className="search-icon">🔍</span>

          <input
            type="text"
            placeholder="Search products, companies or content..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search products"
          />

          {searchTerm && (
            <button
              type="button"
              className="clear-search"
              onClick={() => setSearchTerm("")}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}

        </div>

        <p className="search-result-text">
          {searchTerm.trim()
            ? `${totalFilteredProducts} products found`
            : "Search your favourite pharmaceutical products"}
        </p>

      </section>

      {/* COMPANY SECTIONS */}
      <section className="companies-section">

        {filteredCompanies.map((company) => (

          <div className="company-section" key={company.id}>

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

                <span
                  className="logo-fallback"
                  style={company.logo ? undefined : { display: "flex" }}
                >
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

                    <span className="product-content">
                      {product.content}
                    </span>

                    <h3>{product.name}</h3>

                    <div className="product-card-actions">

                      <button
                        type="button"
                        className="product-info-btn"
                        onClick={() => handleProductInfo(company, product)}
                      >
                        Product Info →
                      </button>

                      <button
                        type="button"
                        className="product-enquiry-btn"
                        onClick={() => handleOpenEnquiry(product)}
                      >
                        Enquire Now →
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          </div>

        ))}

        {/* NO PRODUCTS FOUND */}
        {filteredCompanies.length === 0 && (

          <div className="no-products-found">

            <h2>No Products Found!</h2>

            <p>
              Sorry, we couldn't find any matching products.
              Try another product or company name.
            </p>

            <button
              type="button"
              onClick={() => setSearchTerm("")}
            >
              View All Products
            </button>

          </div>

        )}

      </section>

      {/* CONTACT SECTION */}
      <section className="products-contact">

        <h2>Looking for Pharmaceutical Products?</h2>

        <p>
          Contact Shree Sai Enterprise for product
          information, availability and wholesale enquiries.
        </p>

        <Link
          to="/contact"
          className="products-contact-btn"
        >
          Get In Touch →
        </Link>

      </section>

      {/* ENQUIRY MODAL */}
      {showEnquiry && renderEnquiryModal()}

    </div>
  );
}

export default Product;
