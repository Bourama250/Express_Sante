import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { apiClient, apiFetch, clearAccessToken, setAccessToken } from "../utils/api";

const defaultAuth = {
  user: null,
  loading: false,
  loginFromResponse: () => {},
  logout: async () => {},
};

const AuthContext = createContext(defaultAuth);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const sessionChanged = useRef(false);

  const loginFromResponse = useCallback((auth) => {
    sessionChanged.current = true;
    setAccessToken(auth?.accessToken);
    setUser(auth?.user ?? null);
  }, []);

  const logout = useCallback(async () => {
    sessionChanged.current = true;
    try {
      await apiClient.post("/auth/logout");
    } finally {
      clearAccessToken();
      setUser(null);
    }
  }, []);

  useEffect(() => {
    let active = true;
    apiFetch("/auth/refresh", { method: "POST" })
      .then(async (response) => {
        if (!response.ok) {
          clearAccessToken();
          return;
        }
        const auth = await response.json();
        if (active && !sessionChanged.current) loginFromResponse(auth);
      })
      .catch(() => {
        if (!sessionChanged.current) clearAccessToken();
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [loginFromResponse]);

  return (
    <AuthContext.Provider value={{ user, loading, loginFromResponse, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
