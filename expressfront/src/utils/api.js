import axios from "axios";

const BACKEND_ORIGIN = "http://localhost:8081";
let accessToken = null;
let refreshPromise = null;

export function normalizeApiUrl(url) {
  if (typeof url !== "string" || !url.startsWith(BACKEND_ORIGIN)) {
    return url;
  }
  return url.replace(BACKEND_ORIGIN, "");
}

export function setAccessToken(token) {
  accessToken = token || null;
}

export function clearAccessToken() {
  accessToken = null;
}

async function refreshAccessToken() {
  if (!refreshPromise) {
    refreshPromise = fetch("/auth/refresh", {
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
  const normalizedUrl = normalizeApiUrl(url);
  const send = () => {
    const headers = { ...options.headers, "Content-Type": "application/json" };
    if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
    return fetch(normalizedUrl, {
      ...options,
      credentials: "include",
      headers,
    });
  };

  let response = await send();
  if (
    response.status === 401 &&
    !String(normalizedUrl).startsWith("/auth/")
  ) {
    const auth = await refreshAccessToken();
    if (auth) response = await send();
  }
  return response;
}

export const apiClient = axios.create({ withCredentials: true });

apiClient.interceptors.request.use((config) => {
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
