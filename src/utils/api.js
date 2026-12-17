// Keep the API address in .env (VITE_API_URL) so it can change for deployment.
export const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");

export function getAuthHeaders(includeJson = false) {
  const token = localStorage.getItem("token") || sessionStorage.getItem("token");
  return {
    ...(includeJson ? { "Content-Type": "application/json" } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}
