
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Admin_css/AdminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (loading) return;

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost/medical_backend/login.php",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: email.trim(),
            password: password
          })
        }
      );

      const responseText = await response.text();

      let data;

      try {
        data = JSON.parse(responseText);
      } catch {
        throw new Error(
          "Invalid PHP response. Please check login.php."
        );
      }

      if (!response.ok || !data.success) {
        setMessage(
          data.message || "Invalid email or password."
        );
        return;
      }

      navigate("/admin/dashboard", { replace: true });

    } catch (error) {
      console.error("Admin Login Error:", error);

      setMessage(
        error.message || "Unable to connect to PHP server."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">

      <form
        className="admin-login-card"
        onSubmit={handleLogin}
      >

        <h2>Shree Sai Enterprise</h2>

        <p>Admin Login</p>

        <label htmlFor="admin-email">
          Email Address
        </label>

        <input
          id="admin-email"
          type="email"
          placeholder="Enter admin email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="username"
          required
        />

        <label htmlFor="admin-password">
          Password
        </label>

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

      </form>

    </div>
  );
}

export default AdminLogin;
