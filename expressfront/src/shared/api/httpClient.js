import axios from "axios";

// In production the env var is set at build time (see .env.production).
// In development with `npm start` the CRA proxy forwards relative paths,
// so we fall back to "" (relative) which lets the proxy handle it.
const BASE_URL = process.env.REACT_APP_API_URL || "";

let accessToken = null;
let refreshPromise = null;

export function normalizeApiUrl(url) {
  if (typeof url !== "string") return url;
  // If a full URL matching our base was accidentally passed in, strip it
  // so we always send relative paths (nginx/proxy handles routing).
  if (BASE_URL && url.startsWith(BASE_URL)) {
    return url.slice(BASE_URL.length) || "/";
  }
  return url;
}

export function setAccessToken(token) {
  accessToken = token || null;
}

export function clearAccessToken() {
  accessToken = null;
}

// Resolve a path like "/auth/refresh" against BASE_URL.
// When BASE_URL is "" (dev proxy), returns the path as-is.
function resolveUrl(path) {
  return BASE_URL ? `${BASE_URL}${path}` : path;
}

async function refreshAccessToken() {
  if (!refreshPromise) {
    refreshPromise = fetch(resolveUrl("/auth/refresh"), {
      method: "POST",
      credentials: "include",
    })
      .then(async (response) => {
        if (!response.ok) {
          clearAccessToken();
          return null;
        }
        const auth = await response.json();
        setAccessToken(auth.accessToken);
        return auth;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

export async function apiFetch(url, options = {}) {
  // url is always a relative path like "/auth/login"
  const resolved = resolveUrl(url);
  const send = () => {
    const headers = { ...options.headers, "Content-Type": "application/json" };
    if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
    return fetch(resolved, {
      ...options,
      credentials: "include",
      headers,
    });
  };

  let response = await send();
  if (response.status === 401 && !url.startsWith("/auth/")) {
    const auth = await refreshAccessToken();
    if (auth) response = await send();
  }
  return response;
}

export const apiClient = axios.create({
  baseURL: BASE_URL || undefined,
  withCredentials: true,
});

apiClient.interceptors.request.use((config) => {
  // normalizeApiUrl strips BASE_URL if someone accidentally passed a full URL
  config.url = normalizeApiUrl(config.url);
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error.config;
    if (
      error.response?.status !== 401 ||
      !config ||
      config._authRetry ||
      String(config.url).startsWith("/auth/")
    ) {
      throw error;
    }
    config._authRetry = true;
    const auth = await refreshAccessToken();
    if (!auth) throw error;
    config.headers.Authorization = `Bearer ${auth.accessToken}`;
    return apiClient(config);
  },
);
