import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Admin_css/AdminLogin.css";
import { checkSession, loginAdmin } from "../lib/api";

// Demo admin account (seeded in medical_backend/database.sql).
// Shown on this page for quick testing — remove in production.
const DEMO_EMAIL = "demo@shreesai.com";
const DEMO_PASSWORD = "Demo@12345";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);

  // Already logged in (e.g. revisiting /admin): skip the form.
  useEffect(() => {
    let active = true;
    checkSession()
      .then(({ loggedIn }) => {
        if (active && loggedIn) navigate("/admin/dashboard", { replace: true });
      })
      .catch(() => {
        // Backend unreachable: stay on the form; the login submit will
        // surface the connection error with instructions.
      })
      .finally(() => {
        if (active) setCheckingSession(false);
      });
    return () => {
      active = false;
    };
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (loading) return;

    setMessage("");
    setLoading(true);

    try {
      await loginAdmin(email, password);
      navigate("/admin/dashboard", { replace: true });
    } catch (error) {
      console.error("Admin Login Error:", error);
      setMessage(error.message || "Unable to login. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (checkingSession) {
    return <div className="admin-login-page">Loading...</div>;
  }

  return (
    <div className="admin-login-page">
      <form className="admin-login-card" onSubmit={handleLogin}>
        <h2>Shree Sai Enterprise</h2>

        <p>Admin Login</p>

        <label htmlFor="admin-email">Email Address</label>

        <input
          id="admin-email"
          type="email"
          placeholder="Enter admin email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="username"
          required
        />

        <label htmlFor="admin-password">Password</label>

        <input
          id="admin-password"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />

        {message && (
          <p className="admin-error" role="alert">
            {message}
          </p>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Please wait..." : "Login"}
        </button>

        <div className="admin-demo-login">
          <p className="admin-demo-title">Demo Login</p>
          <p>
            Email: <strong>{DEMO_EMAIL}</strong>
          </p>
          <p>
            Password: <strong>{DEMO_PASSWORD}</strong>
          </p>
          <button
            type="button"
            className="admin-demo-btn"
            disabled={loading}
            onClick={() => {
              setEmail(DEMO_EMAIL);
              setPassword(DEMO_PASSWORD);
              setMessage("");
            }}
          >
            Fill Demo Login
          </button>
        </div>
      </form>
    </div>
  );
}

export default AdminLogin;
