import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { checkSession } from "../lib/api";
// Styles for the loading/error states below; imported here (not only by
// Dashboard) so direct visits to /admin/products etc. are styled too.
import "../Admin_css/Dashboard.css";

// Guards every /admin/* page (except the login page itself).
// - Session valid      -> render children, passing { adminName } via render prop
//                         if children is a function, otherwise plain children.
// - Not logged in      -> redirect to /admin
// - Backend unreachable-> show the connection error instead of a redirect
//                         loop (login page would fail to connect too).
function ProtectedRoute({ children }) {
  const [state, setState] = useState("checking"); // checking | ok | unauthenticated | error
  const [adminName, setAdminName] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let active = true;

    checkSession()
      .then(({ loggedIn, name }) => {
        if (!active) return;
        if (loggedIn) {
          setAdminName(name || "Admin");
          setState("ok");
        } else {
          setState("unauthenticated");
        }
      })
      .catch((error) => {
        if (!active) return;
        console.error("Session Check Error:", error);
        setErrorMessage(error.message);
        setState("error");
      });

    return () => {
      active = false;
    };
  }, []);

  if (state === "checking") {
    return <div className="dashboard-loading">Loading Dashboard...</div>;
  }

  if (state === "unauthenticated") {
    return <Navigate to="/admin" replace />;
  }

  if (state === "error") {
    return (
      <div className="dashboard-error">
        <h2>Dashboard Error</h2>
        <p>{errorMessage}</p>
        <button type="button" onClick={() => window.location.reload()}>
          Try Again
        </button>
        <button type="button" onClick={() => (window.location.href = "/admin")}>
          Back to Login
        </button>
      </div>
    );
  }

  return typeof children === "function" ? children({ adminName }) : children;
}

export default ProtectedRoute;
