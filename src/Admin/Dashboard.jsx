
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Admin_css/Dashboard.css";

const API_BASE = "http://localhost/medical_backend";

function Dashboard() {
  const navigate = useNavigate();

  const [adminName, setAdminName] = useState("");
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");

  // =====================================
  // CHECK ADMIN SESSION
  // =====================================
  useEffect(() => {
    let active = true;

    const checkAdmin = async () => {
      try {
        const response = await fetch(
          `${API_BASE}/check_session.php`,
          {
            method: "GET",
            credentials: "include",
            headers: {
              Accept: "application/json"
            }
          }
        );

        const responseText = await response.text();

        let data;

        try {
          data = JSON.parse(responseText);
        } catch {
          throw new Error(
            "Invalid PHP response. Check check_session.php."
          );
        }

        if (!active) return;

        if (response.ok && data.loggedIn) {
          setAdminName(data.name || "Admin");
          setError("");
        } else {
          navigate("/admin", { replace: true });
        }

      } catch (err) {
        console.error("Session Check Error:", err);

        if (active) {
          setError(
            "Unable to connect to PHP session. Please check XAMPP."
          );
        }

      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    checkAdmin();

    return () => {
      active = false;
    };
  }, [navigate]);

  // =====================================
  // ADMIN LOGOUT
  // =====================================
  const handleLogout = async () => {
    if (loggingOut) return;

    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmLogout) return;

    setLoggingOut(true);
    setError("");

    try {
      const response = await fetch(
        `${API_BASE}/logout.php`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            Accept: "application/json"
          }
        }
      );

      const responseText = await response.text();

      console.log("Logout Status:", response.status);
      console.log("Logout Response:", responseText);

      let data;

      try {
        data = JSON.parse(responseText);
      } catch {
        throw new Error(
          "Invalid PHP response. Please check logout.php."
        );
      }

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Logout failed. Please try again."
        );
      }

      // Redirect after successful logout
      navigate("/admin", { replace: true });

    } catch (err) {
      console.error("Logout Error:", err);

      setError(
        err.message || "Logout failed. Please try again."
      );

    } finally {
      setLoggingOut(false);
    }
  };

  // =====================================
  // LOADING
  // =====================================
  if (loading) {
    return (
      <div className="dashboard-loading">
        Loading Dashboard...
      </div>
    );
  }

  // =====================================
  // SESSION CONNECTION ERROR
  // =====================================
  if (error && !adminName) {
    return (
      <div className="dashboard-error">
        <h2>Dashboard Error</h2>
        <p>{error}</p>

        <button
          type="button"
          onClick={() => window.location.reload()}
        >
          Try Again
        </button>

        <button
          type="button"
          onClick={() => navigate("/admin")}
        >
          Back to Login
        </button>
      </div>
    );
  }

  // =====================================
  // DASHBOARD UI
  // =====================================
  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <aside className="dashboard-sidebar">

        {/* WEBSITE LOGO */}
        <div className="admin-sidebar-logo">
          <img
            src="/see7.png"
            alt="Shree Sai Enterprise Logo"
          />
        </div>

        <p className="admin-panel-label">
          Admin Panel
        </p>

        {/* SIDEBAR MENU */}
        <nav className="dashboard-sidebar-menu">

          <button
            type="button"
            onClick={() => navigate("/admin/dashboard")}
          >
            🏠 Dashboard
          </button>

          <button
            type="button"
            onClick={() => navigate("/admin/products")}
          >
            💊 Products
          </button>

          <button
            type="button"
            onClick={() => navigate("/admin/companies")}
          >
            🏢 Companies
          </button>

          <button
            type="button"
            onClick={() => navigate("/admin/enquiries")}
          >
            ✉️ Enquiries
          </button>

          {/* LOGOUT */}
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

        {/* DASHBOARD HEADER */}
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

        {/* LOGOUT ERROR */}
        {error && (
          <div className="dashboard-error-message" role="alert">
            {error}
          </div>
        )}

        {/* DASHBOARD CARDS */}
        <div className="dashboard-cards">

          {/* PRODUCTS */}
          <div className="dashboard-card">
            <h3>Total Products</h3>
            <h2>Manage Products</h2>

            <button
              type="button"
              onClick={() => navigate("/admin/products")}
            >
              View Products
            </button>
          </div>

          {/* COMPANIES */}
          <div className="dashboard-card">
            <h3>Companies</h3>
            <h2>Manage Companies</h2>

            <button
              type="button"
              onClick={() => navigate("/admin/companies")}
            >
              View Companies
            </button>
          </div>

          {/* ENQUIRIES */}
          <div className="dashboard-card">
            <h3>Customer Enquiries</h3>
            <h2>Manage Enquiries</h2>

            <button
              type="button"
              onClick={() => navigate("/admin/enquiries")}
            >
              View  Enquiries
            </button>
          </div>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;
