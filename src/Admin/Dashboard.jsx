import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Admin_css/Dashboard.css";
import { logoutAdmin } from "../lib/api";

function Dashboard({ adminName = "Admin" }) {
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");

  const handleLogout = async () => {
    if (loggingOut) return;
    if (!window.confirm("Are you sure you want to logout?")) return;

    setLoggingOut(true);
    setError("");

    try {
      await logoutAdmin();
      navigate("/admin", { replace: true });
    } catch (err) {
      console.error("Logout Error:", err);
      // Session already gone server-side counts as logged out.
      if (err.status === 401) {
        navigate("/admin", { replace: true });
        return;
      }
      setError(err.message || "Logout failed. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div className="dashboard">
      {/* SIDEBAR */}
      <aside className="dashboard-sidebar">
        <div className="admin-sidebar-logo">
          <img src="/see7.png" alt="Shree Sai Enterprise Logo" />
        </div>

        <p className="admin-panel-label">Admin Panel</p>

        <nav className="dashboard-sidebar-menu">
          <button type="button" onClick={() => navigate("/admin/dashboard")}>
            🏠 Dashboard
          </button>

          <button type="button" onClick={() => navigate("/admin/products")}>
            💊 Products
          </button>

          <button type="button" onClick={() => navigate("/admin/companies")}>
            🏢 Companies
          </button>

          <button type="button" onClick={() => navigate("/admin/enquiries")}>
            ✉️ Enquiries
          </button>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
          >
            🚪 {loggingOut ? "Logging Out..." : "Logout"}
          </button>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="dashboard-main">
        <div className="dashboard-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Welcome back, {adminName}!</p>
          </div>

          <button
            type="button"
            className="logout-button"
            onClick={handleLogout}
            disabled={loggingOut}
          >
            {loggingOut ? "Logging Out..." : "Logout"}
          </button>
        </div>

        {error && (
          <div className="dashboard-error-message" role="alert">
            {error}
          </div>
        )}

        <div className="dashboard-cards">
          <div className="dashboard-card">
            <h3>Total Products</h3>
            <h2>Manage Products</h2>
            <button type="button" onClick={() => navigate("/admin/products")}>
              View Products
            </button>
          </div>

          <div className="dashboard-card">
            <h3>Companies</h3>
            <h2>Manage Companies</h2>
            <button type="button" onClick={() => navigate("/admin/companies")}>
              View Companies
            </button>
          </div>

          <div className="dashboard-card">
            <h3>Customer Enquiries</h3>
            <h2>Manage Enquiries</h2>
            <button type="button" onClick={() => navigate("/admin/enquiries")}>
              View Enquiries
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
