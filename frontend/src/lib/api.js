import { getUser, setUser, clearAuth } from "./auth";

// ─── Fetch wrapper ──────────────────────────────────────────────────────────

async function apiFetch(endpoint, options = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  const res = await fetch(`/api/proxy${endpoint}`, {
    ...options,
    headers,
  });

  // If 401, try refreshing the token
  if (res.status === 401) {
    const refreshed = await refreshAccessToken();
    if (refreshed) {
      // Retry request (cookies automatically attached)
      return fetch(`/api/proxy${endpoint}`, { ...options, headers });
    } else {
      clearAuth();
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
      throw new Error("Session expired");
    }
  }

  return res;
}

async function refreshAccessToken() {
  try {
    const res = await fetch(`/api/auth/refresh`, {
      method: "POST",
    });
    return res.ok;
  } catch {
    return false;
  }
}

// ─── Auth API ───────────────────────────────────────────────────────────────

export async function loginUser(email, password) {
  const res = await fetch(`/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Login failed");
  }

  const data = await res.json();
  if (data.user) setUser(data.user);
  return data;
}

export async function registerUser(name, email, password) {
  // Using the new proxy for registration
  const res = await fetch(`/api/proxy/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Registration failed");
  }

  const data = await res.json();
  // Registration usually returns tokens too, so we'd need to log them in,
  // but let's assume they redirect to login or we call login manually.
  return data;
}

export async function logoutUser() {
  await fetch(`/api/auth/logout`, { method: "POST" });
  clearAuth();
}

// ─── Servers API ────────────────────────────────────────────────────────────

export async function fetchServers() {
  const res = await apiFetch("/servers");
  if (!res.ok) throw new Error("Failed to fetch servers");
  return res.json();
}

export async function addServer(serverData) {
  const res = await apiFetch("/servers", {
    method: "POST",
    body: JSON.stringify(serverData),
  });
  if (!res.ok) throw new Error("Failed to add server");
  return res.json();
}

export async function deleteServer(serverId) {
  const res = await apiFetch(`/servers/${serverId}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete server");
  return res.json();
}

export async function fetchServerMetrics(serverId) {
  const res = await apiFetch(`/servers/${serverId}/metrics`);
  if (!res.ok) throw new Error("Failed to fetch metrics");
  return res.json();
}
