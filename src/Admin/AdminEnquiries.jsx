
import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Admin_css/AdminEnquiries.css";

const API = "http://localhost/medical_backend/manage_enquiries.php";

function AdminEnquiries() {
  const navigate = useNavigate();

  const [enquiries, setEnquiries] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);

  // ====================================
  // LOAD ENQUIRIES
  // ====================================

  const loadEnquiries = useCallback(async () => {
    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(API, {
        credentials: "include"
      });

      const data = await response.json();

      if (response.status === 401) {
        navigate("/admin");
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load enquiries.");
      }

      setEnquiries(data.enquiries || []);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    loadEnquiries();
  }, [loadEnquiries]);

  // ====================================
  // DELETE ENQUIRY
  // ====================================

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this enquiry?"
    );

    if (!confirmDelete) return;

    try {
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
        throw new Error(data.message || "Unable to delete enquiry.");
      }

      setSelectedEnquiry(null);
      setMessage(data.message);
      await loadEnquiries();
    } catch (error) {
      setMessage(error.message);
    }
  };

  // ====================================
  // SEARCH ENQUIRIES
  // ====================================

  const filteredEnquiries = enquiries.filter((item) => {
    const searchText = search.toLowerCase().trim();

    return (
      String(item.name || "").toLowerCase().includes(searchText) ||
      String(item.email || "").toLowerCase().includes(searchText) ||
      String(item.phone || "").toLowerCase().includes(searchText) ||
      String(item.message || "").toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="admin-enquiries-page">

      {/* HEADER */}
      <header className="enquiries-header">
        <div>
          <span className="enquiries-subtitle">
            SHREE SAI ENTERPRISE
          </span>
          <h1>Manage Enquiries</h1>
          <p>View and manage customer enquiries.</p>
        </div>

        <button
          className="enquiries-back-btn"
          onClick={() => navigate("/admin/dashboard")}
        >
          ← Back to Dashboard
        </button>
      </header>

      {/* SUMMARY */}
      <section className="enquiries-summary">
        <div className="enquiry-summary-card">
          <div className="enquiry-summary-icon">✉</div>
          <div>
            <h3>{enquiries.length}</h3>
            <p>Total Enquiries</p>
          </div>
        </div>
      </section>

      {/* TOOLBAR */}
      <section className="enquiries-toolbar">
        <input
          type="text"
          placeholder="Search by name, email, phone or message..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          type="button"
          onClick={loadEnquiries}
          disabled={loading}
        >
          ↻ Refresh
        </button>
      </section>

      {message && (
        <div className="enquiries-message">
          {message}
        </div>
      )}

      {/* ENQUIRY TABLE */}
      <section className="enquiries-table-section">

        <div className="enquiries-table-heading">
          <h2>Customer Enquiries</h2>
          <span>{filteredEnquiries.length} Records</span>
        </div>

        {loading ? (
          <p className="enquiries-empty">Loading enquiries...</p>
        ) : filteredEnquiries.length === 0 ? (
          <p className="enquiries-empty">No enquiries found.</p>
        ) : (
          <div className="enquiries-table-wrapper">
            <table className="enquiries-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Customer Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Message</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredEnquiries.map((item) => (
                  <tr key={item.id}>
                    <td>#{item.id}</td>
                    <td>{item.name || "-"}</td>
                    <td>{item.email || "-"}</td>
                    <td>{item.phone || "-"}</td>
                    <td className="enquiry-message-cell">
                      {item.message || "-"}
                    </td>

                    <td className="enquiry-actions">
                      <button
                        className="enquiry-view-btn"
                        onClick={() => setSelectedEnquiry(item)}
                      >
                        View
                      </button>

                      <button
                        className="enquiry-delete-btn"
                        onClick={() => handleDelete(item.id)}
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

      {/* VIEW ENQUIRY MODAL */}
      {selectedEnquiry && (
        <div
          className="enquiry-view-overlay"
          onClick={() => setSelectedEnquiry(null)}
        >
          <div
            className="enquiry-view-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="enquiry-modal-close"
              onClick={() => setSelectedEnquiry(null)}
              aria-label="Close"
            >
              ×
            </button>

            <span className="enquiries-subtitle">
              CUSTOMER MESSAGE
            </span>

            <h2>{selectedEnquiry.name || "Customer"}</h2>

            <div className="enquiry-detail-row">
              <strong>Email</strong>
              <span>{selectedEnquiry.email || "-"}</span>
            </div>

            <div className="enquiry-detail-row">
              <strong>Phone</strong>
              <span>{selectedEnquiry.phone || "-"}</span>
            </div>

            <div className="enquiry-full-message">
              <strong>Message</strong>
              <p>{selectedEnquiry.message || "No message provided."}</p>
            </div>

            <button
              className="enquiry-modal-delete"
              onClick={() => handleDelete(selectedEnquiry.id)}
            >
              Delete Enquiry
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default AdminEnquiries;
