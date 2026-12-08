export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8000/api/v1";

export async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }

  return data;
}

export const authApi = {
  googleLogin: (credential) =>
    apiRequest("/auth/google", {
      method: "POST",
      body: JSON.stringify({ credential, token: credential }),
    }),
};

export const eventsApi = {
  getLiveSeatCounts: () => apiRequest("/events/seat-counts"),

  getUserRegistrations: (userId) => apiRequest(`/events/user/${userId}`),

  createOrder: (totalAmount) =>
    apiRequest("/events/create-order", {
      method: "POST",
      body: JSON.stringify({ totalAmount }),
    }),

  verifyPayment: (payload) =>
    apiRequest("/events/verify", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

    claimFreePass: (userId, event) =>
    apiRequest("/events/claim-free", {
      method: "POST",
      body: JSON.stringify({ userId, event }),
    }),
};