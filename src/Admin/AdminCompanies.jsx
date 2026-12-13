
import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Admin_css/AdminCompanies.css";

const API = "http://localhost/medical_backend/companies.php";

const emptyForm = {
  name: "",
  description: "",
  logo: null
};

function AdminCompanies() {
  const navigate = useNavigate();

  const [companies, setCompanies] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const loadCompanies = useCallback(async () => {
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
        throw new Error(data.message || "Unable to load companies.");
      }

      setCompanies(data.companies || []);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    loadCompanies();
  }, [loadCompanies]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "logo") {
      const file = files[0] || null;
      setForm((prev) => ({ ...prev, logo: file }));
      setPreview(file ? URL.createObjectURL(file) : "");
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setPreview("");
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("description", form.description);

      if (form.logo) {
        formData.append("logo", form.logo);
      }

      if (editingId) {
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
        throw new Error(data.message || "Unable to save company.");
      }

      setMessage(data.message);
      resetForm();
      await loadCompanies();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (company) => {
    setEditingId(company.id);
    setForm({
      name: company.name || "",
      description: company.description || "",
      logo: null
    });
    setPreview(company.logo_url || "");
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this company?")) {
      return;
    }

    try {
      const response = await fetch(API, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ action: "delete", id })
      });

      const data = await response.json();

      if (response.status === 401) {
        navigate("/admin");
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to delete company.");
      }

      setMessage(data.message);
      await loadCompanies();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const filteredCompanies = companies.filter((company) =>
    `${company.name} ${company.description || ""}`
      .toLowerCase()
      .includes(search.toLowerCase().trim())
  );

  return (
    <div className="companies-admin-page">
      <header className="companies-admin-header">
        <div>
          <h1>Manage Companies</h1>
          <p>Manage pharmaceutical companies and their logos.</p>
        </div>

        <button
          className="companies-back-btn"
          onClick={() => navigate("/admin/dashboard")}
        >
          Back to Dashboard
        </button>
      </header>

      <div className="companies-toolbar">
        <input
          type="search"
          placeholder="Search company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          className="companies-add-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          + Add Company
        </button>
      </div>

      {message && (
        <div className="companies-message" role="status">
          {message}
        </div>
      )}

      {showForm && (
        <form className="company-form" onSubmit={handleSubmit}>
          <h2>{editingId ? "Edit Company" : "Add New Company"}</h2>

          <div className="company-form-grid">
            <div className="company-field">
              <label htmlFor="companyName">Company Name *</label>
              <input
                id="companyName"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Example: Cipla"
                required
                maxLength="150"
              />
            </div>

            <div className="company-field">
              <label htmlFor="companyDescription">Description</label>
              <textarea
                id="companyDescription"
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Enter company description"
                rows="4"
              />
            </div>

            <div className="company-field">
              <label htmlFor="companyLogo">Company Logo</label>
              <input
                id="companyLogo"
                type="file"
                name="logo"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleChange}
              />

              <small>JPG, PNG or WEBP. Maximum 3 MB.</small>

              {preview && (
                <img
                  src={preview}
                  alt="Company logo preview"
                  className="company-logo-preview"
                />
              )}
            </div>
          </div>

          <div className="company-form-actions">
            <button type="submit" disabled={saving}>
              {saving
                ? "Saving..."
                : editingId
                ? "Update Company"
                : "Save Company"}
            </button>

            <button
              type="button"
              className="company-cancel-btn"
              onClick={resetForm}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <section className="companies-list-section">
        <div className="companies-list-heading">
          <h2>All Companies</h2>
          <span>Total Companies: {companies.length}</span>
        </div>

        {loading ? (
          <p>Loading companies...</p>
        ) : filteredCompanies.length === 0 ? (
          <p className="companies-empty">No companies found.</p>
        ) : (
          <div className="companies-table-wrapper">
            <table className="companies-table">
              <thead>
                <tr>
                  <th>Logo</th>
                  <th>Company Name</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredCompanies.map((company) => (
                  <tr key={company.id}>
                    <td>
                      {company.logo_url ? (
                        <img
                          src={company.logo_url}
                          alt={`${company.name} logo`}
                          className="company-table-logo"
                        />
                      ) : (
                        <span>No Logo</span>
                      )}
                    </td>

                    <td>{company.name}</td>
                    <td>{company.description || "-"}</td>

                    <td className="company-action-buttons">
                      <button
                        className="company-edit-btn"
                        onClick={() => handleEdit(company)}
                      >
                        Edit
                      </button>

                      <button
                        className="company-delete-btn"
                        onClick={() => handleDelete(company.id)}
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

export default AdminCompanies;
