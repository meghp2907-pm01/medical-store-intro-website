// Central API client for the PHP backend (medical_backend/).
//
// Base URL resolution:
//   1. REACT_APP_API_BASE_URL env var (production / non-localhost hosts), e.g.
//      https://example.com/medical_backend  -- see .env.example
//   2. Same hostname as the page being served, e.g. page on
//      http://127.0.0.1:3000 -> backend http://127.0.0.1/medical_backend,
//      page on http://localhost:3000 -> backend http://localhost/medical_backend.
//      Deriving it from window.location.hostname is load-bearing: the session
//      cookie is SameSite=Lax, so a page on 127.0.0.1 talking to a backend on
//      "localhost" (or vice versa) is cross-site and the login cookie is
//      dropped by the browser, making login appear to succeed then immediately
//      bounce back to /admin.
//
// Error contract: apiFetch rejects with an Error that has `.status` set when
// the server responded (401 = not logged in), and a human-readable message
// for network failures (Apache/MySQL down, wrong backend URL, CORS block).

export const API_BASE =
  process.env.REACT_APP_API_BASE_URL?.replace(/\/+$/, "") ||
  (typeof window !== "undefined"
    ? `${window.location.protocol}//${window.location.hostname}/medical_backend`
    : "http://localhost/medical_backend");

const CONNECTION_HINT =
  `Cannot connect to the backend at ${API_BASE}. ` +
  "Start Apache and MySQL in XAMPP, make sure the medical_backend folder is " +
  "inside htdocs, and open this site via localhost (not 127.0.0.1 vs localhost mismatch).";

export async function apiFetch(path, options = {}) {
  const { credentials = "include", ...rest } = options;

  let response;
  try {
    response = await fetch(`${API_BASE}/${path.replace(/^\/+/, "")}`, {
      credentials,
      ...rest,
    });
  } catch (networkError) {
    // TypeError: Failed to fetch -- Apache down, backend URL wrong, or CORS blocked.
    const error = new Error(CONNECTION_HINT);
    error.status = 0;
    error.cause = networkError;
    throw error;
  }

  const responseText = await response.text();

  let data = null;
  if (responseText.trim()) {
    try {
      data = JSON.parse(responseText);
    } catch {
      // PHP fatal errors / Apache 404 pages return HTML, not JSON.
      const error = new Error(
        `Backend endpoint /${path} returned a non-JSON response (HTTP ${response.status}). ` +
          "Check that the PHP file exists in htdocs/medical_backend and check the Apache/PHP error log. " +
          `Server said: ${responseText.replace(/\s+/g, " ").slice(0, 200)}`
      );
      error.status = response.status;
      throw error;
    }
  }

  if (!response.ok || (data && data.success === false)) {
    const error = new Error(
      (data && data.message) ||
        `Request failed (HTTP ${response.status}).`
    );
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data || {};
}

// --- Auth endpoints -------------------------------------------------------

export function loginAdmin(email, password) {
  return apiFetch("login.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: email.trim(), password }),
  });
}

// Never throws for "not logged in" -- returns { loggedIn: false }.
// Throws only on connection/server errors so ProtectedRoute can show them.
export async function checkSession() {
  try {
    const data = await apiFetch("check_session.php", {
      method: "GET",
      headers: { Accept: "application/json" },
    });
    return {
      loggedIn: Boolean(data.loggedIn),
      name: data.name || (data.admin && data.admin.name) || "",
      admin: data.admin || null,
    };
  } catch (error) {
    if (error.status === 401) return { loggedIn: false, name: "", admin: null };
    throw error;
  }
}

export function logoutAdmin() {
  return apiFetch("logout.php", {
    method: "POST",
    headers: { Accept: "application/json" },
  });
}

export function isUnauthorized(error) {
  return Boolean(error && error.status === 401);
}
