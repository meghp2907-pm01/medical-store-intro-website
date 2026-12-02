import React, { useState } from "react";
import { Link } from "react-router-dom";


function Product() {

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");

  const products = [
    {
      id: 1,
      name: "Tablets",
      category: "Medicines",
      description: "Pharmaceutical tablet products for healthcare needs.",
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600"
    },
    {
      id: 2,
      name: "Capsules",
      category: "Medicines",
      description: "Capsule-based pharmaceutical products.",
      image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=600"
    },
    {
      id: 3,
      name: "Syrups",
      category: "Medicines",
      description: "Liquid medicine products for healthcare requirements.",
      image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=600"
    },
    {
      id: 4,
      name: "Medical Equipment",
      category: "Medical Supplies",
      description: "Medical equipment and healthcare supplies.",
      image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=600"
    },
    {
      id: 5,
      name: "First Aid Products",
      category: "Medical Supplies",
      description: "Essential first aid and medical care products.",
      image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=600"
    },
    {
      id: 6,
      name: "Healthcare Products",
      category: "Healthcare",
      description: "Healthcare products for everyday medical needs.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600"
    }
  ];

  const categories = [
    "All",
    "Medicines",
    "Medical Supplies",
    "Healthcare"
  ];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="product-page">

      {/* Product Hero Section */}
      <section className="product-hero">
        <h1>Our Products</h1>
        <p>
          Quality Pharmaceutical and Healthcare Products
        </p>

        <Link to="/contact" className="product-hero-btn">
          Enquire Now →
        </Link>
      </section>

      {/* Product Introduction */}
      <section className="product-intro">
        <h2>Explore Our Products</h2>

        <p>
          Shree Sai Enterprise provides pharmaceutical and
          healthcare product distribution services for medical
          stores, pharmacies and hospitals.
        </p>
      </section>

      {/* Product Search */}
      <section className="product-section">

        <div className="product-search">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Category Filter */}
        <div className="product-categories">
          {categories.map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category
                  ? "category-btn active"
                  : "category-btn"
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Cards */}
        <div className="product-grid">

          {filteredProducts.length > 0 ? (

            filteredProducts.map((product) => (

              <div className="product-card" key={product.id}>

                <div className="product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://placehold.co/600x400/EAF5FA/123B5D?text=Healthcare+Product";
                    }}
                  />
                </div>

                <div className="product-details">

                  <span className="product-category">
                    {product.category}
                  </span>

                  <h3>{product.name}</h3>

                  <p>{product.description}</p>

                  <Link
                    to="/contact"
                    className="product-enquiry-btn"
                  >
                    Enquire Now →
                  </Link>

                </div>

              </div>

            ))

          ) : (

            <div className="no-products">
              <h3>No Products Found</h3>
              <p>Try searching with another product name.</p>
            </div>

          )}

        </div>

      </section>

      {/* Wholesale Enquiry Section */}
      <section className="product-contact">

        <h2>Looking for Pharmaceutical Products?</h2>

        <p>
          Contact Shree Sai Enterprise for wholesale product
          availability, pricing and distribution enquiries.
        </p>

        <Link to="/contact" className="product-contact-btn">
          Contact Us →
        </Link>

      </section>

    </div>
  );
}

export default Product;