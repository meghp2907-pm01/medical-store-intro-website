
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Admin_css/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [adminName, setAdminName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // CHECK ADMIN SESSION
  useEffect(() => {
    let active = true;

    const checkAdmin = async () => {
      try {
        const response = await fetch(
          "http://localhost/backend_medical-store/check_session.php",
          {
            method: "GET",
            credentials: "include"
          }
        );

        const data = await response.json();

        if (!active) return;

        if (response.ok && data.loggedIn) {
          setAdminName(data.name);
        } else {
          navigate("/admin", { replace: true });
        }

      } catch (err) {
        if (active) {
          setError("Unable to connect to PHP session. Check XAMPP.");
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

  // ADMIN LOGOUT
  const handleLogout = async () => {
    try {
      await fetch(
        "http://localhost/backend_medical-store/logout.php",
        {
          method: "POST",
          credentials: "include"
        }
      );

      navigate("/admin", { replace: true });

    } catch {
      setError("Logout failed. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        Loading Dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-error">
        {error}
      </div>
    );
  }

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
          >
            🚪 Logout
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
          >
            Logout
          </button>

        </div>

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
              View Enquiries
            </button>
          </div>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;
