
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

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost/backend_medical-store/login.php",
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

      const resultText = await response.text();

      let data;

      try {
        data = JSON.parse(resultText);
      } catch {
        throw new Error(
          "PHP returned an invalid response. Check login.php and db.php."
        );
      }

      if (response.ok && data.success) {
        navigate("/admin/dashboard");
      } else {
        setMessage(data.message || "Invalid email or password.");
      }

    } catch (error) {
      console.error("Admin Login Error:", error);
      setMessage(error.message || "Cannot connect to PHP server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <form className="admin-login-card" onSubmit={handleLogin}>

        <h2>Shree Sai Enterprise</h2>
        <p>Admin Login</p>

        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter admin email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {message && (
          <p className="admin-error">{message}</p>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Please wait..." : "Login"}
        </button>

      </form>
    </div>
  );
}

export default AdminLogin;
