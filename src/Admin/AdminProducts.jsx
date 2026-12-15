
import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "../Admin_css/AdminProducts.css";

const API = "http://localhost/backend_medical-store/products.php";

const emptyForm = {
  name: "",
  company: "",
  composition: "",
  packaging: "",
  mrp: "",
  storage: "",
  image: null
};

function AdminProducts() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [preview, setPreview] = useState("");

  // LOAD ALL PRODUCTS
  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);

      const response = await fetch(API, {
        credentials: "include"
      });

      const data = await response.json();

      if (response.status === 401) {
        navigate("/admin");
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load products");
      }

      setProducts(data.products || []);

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  // LOAD PRODUCTS WHEN PAGE OPENS
  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  // HANDLE INPUT CHANGES
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      const file = files[0] || null;

      setForm((prev) => ({
        ...prev,
        image: file
      }));

      if (file) {
        setPreview(URL.createObjectURL(file));
      } else {
        setPreview("");
      }
    } else {
      setForm((prev) => ({
        ...prev,
        [name]: value
      }));
    }
  };

  // RESET FORM
  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setPreview("");
    setShowForm(false);
  };

  // ADD OR UPDATE PRODUCT
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setSaving(true);

    try {
      const formData = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        if (value !== null && value !== "") {
          formData.append(key, value);
        }
      });

      if (editingId !== null) {
        formData.append("id", editingId);
      }

      const response = await fetch(API, {
        method: "POST",
        credentials: "include",
        body: formData
      });

      const data = await response.json();

      if (response.status === 401) {
        navigate("/admin");
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to save product");
      }

      setMessage(data.message || "Product saved successfully");

      resetForm();

      await loadProducts();

    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  };

  // EDIT PRODUCT
  const handleEdit = (product) => {
    setEditingId(product.id);

    setForm({
      name: product.name || "",
      company: product.company || "",
      composition: product.composition || "",
      packaging: product.packaging || "",
      mrp: product.mrp ?? "",
      storage: product.storage || "",
      image: null
    });

    setPreview(product.image_url || "");
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // DELETE PRODUCT
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      setMessage("");

      const response = await fetch(API, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          action: "delete",
          id
        })
      });

      const data = await response.json();

      if (response.status === 401) {
        navigate("/admin");
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to delete product");
      }

      setMessage(data.message || "Product deleted successfully");

      await loadProducts();

    } catch (error) {
      setMessage(error.message);
    }
  };

  // SEARCH PRODUCTS
  const filteredProducts = products.filter((product) => {
    const searchText = search.toLowerCase();

    const productName = String(product.name || "").toLowerCase();
    const companyName = String(product.company || "").toLowerCase();

    return (
      productName.includes(searchText) ||
      companyName.includes(searchText)
    );
  });

  return (
    <div className="products-admin-page">

      {/* HEADER */}
      <header className="products-admin-header">
        <div>
          <h1>Products Management</h1>
          <p>Manage Shree Sai Enterprise medicines</p>
        </div>

        <button
          type="button"
          className="back-dashboard-btn"
          onClick={() => navigate("/admin/dashboard")}
        >
          Back to Dashboard
        </button>
      </header>

      {/* TOOLBAR */}
      <div className="products-toolbar">

        <input
          type="text"
          placeholder="Search product or company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          type="button"
          className="add-product-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          + Add New Product
        </button>

      </div>

      {/* MESSAGE */}
      {message && (
        <div className="products-message">
          {message}
        </div>
      )}

      {/* ADD / EDIT FORM */}
      {showForm && (
        <form
          className="product-form"
          onSubmit={handleSubmit}
        >

          <h2>
            {editingId !== null ? "Edit Product" : "Add New Product"}
          </h2>

          <div className="product-form-grid">

            <div className="product-field">
              <label>Product Name *</label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter product name"
                required
              />
            </div>

            <div className="product-field">
              <label>Company Name *</label>

              <input
                type="text"
                name="company"
                value={form.company}
                onChange={handleChange}
                placeholder="Example: Cipla"
                required
              />
            </div>

            <div className="product-field">
              <label>Composition / Contents</label>

              <textarea
                name="composition"
                value={form.composition}
                onChange={handleChange}
                placeholder="Enter composition or contents"
              />
            </div>

            <div className="product-field">
              <label>Packaging</label>

              <input
                type="text"
                name="packaging"
                value={form.packaging}
                onChange={handleChange}
                placeholder="Example: 10 tablets"
              />
            </div>

            <div className="product-field">
              <label>MRP (₹)</label>

              <input
                type="number"
                name="mrp"
                value={form.mrp}
                onChange={handleChange}
                placeholder="Enter MRP"
                min="0"
                step="0.01"
              />
            </div>

            <div className="product-field">
              <label>Storage Information</label>

              <input
                type="text"
                name="storage"
                value={form.storage}
                onChange={handleChange}
                placeholder="Enter storage information"
              />
            </div>

            <div className="product-field full-width">
              <label>Product Image</label>

              <input
                type="file"
                name="image"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleChange}
              />

              {preview && (
                <img
                  src={preview}
                  className="product-image-preview"
                  alt="Product preview"
                />
              )}

              <small>JPG, PNG or WEBP. Maximum 3 MB.</small>
            </div>

          </div>

          {/* FORM BUTTONS */}
          <div className="product-form-actions">

            <button
              type="submit"
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : editingId !== null
                ? "Update Product"
                : "Save Product"}
            </button>

            <button
              type="button"
              className="cancel-product-btn"
              onClick={resetForm}
            >
              Cancel
            </button>

          </div>

        </form>
      )}

      {/* PRODUCTS LIST */}
      <section className="products-list-section">

        <div className="products-list-heading">
          <h2>All Products</h2>

          <span>
            Total Products: {products.length}
          </span>
        </div>

        {loading ? (
          <p>Loading products...</p>
        ) : filteredProducts.length === 0 ? (
          <p className="no-products">
            No products found.
          </p>
        ) : (

          <div className="products-table-wrapper">

            <table className="products-table">

              <thead>
                <tr>
                  <th>Image</th>
                  <th>Product Name</th>
                  <th>Company</th>
                  <th>Composition</th>
                  <th>Packaging</th>
                  <th>MRP</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {filteredProducts.map((product) => (

                  <tr key={product.id}>

                    <td>
                      {product.image_url ? (
                        <img
                          src={product.image_url}
                          className="product-table-image"
                          alt={product.name || "Product"}
                        />
                      ) : (
                        <span>No Image</span>
                      )}
                    </td>

                    <td>{product.name || "-"}</td>

                    <td>{product.company || "-"}</td>

                    <td>{product.composition || "-"}</td>

                    <td>{product.packaging || "-"}</td>

                    <td>
                      {product.mrp !== null &&
                      product.mrp !== "" &&
                      Number(product.mrp) > 0
                        ? `₹${Number(product.mrp).toFixed(2)}`
                        : "-"}
                    </td>

                    <td className="product-action-buttons">

                      <button
                        type="button"
                        className="edit-product-btn"
                        onClick={() => handleEdit(product)}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="delete-product-btn"
                        onClick={() => handleDelete(product.id)}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </section>

    </div>
  );
}

export default AdminProducts;
