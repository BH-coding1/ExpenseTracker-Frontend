import api from "@/lib/axios";
import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { setStoredAccessToken } from "@/lib/authToken";

interface AuthContextType {
  accessToken: string | null;
  setAccessToken: (token: string | null) => void;
  user: { id: string; email: string; name: string } | null;
  setUser: (user: AuthContextType["user"]) => void;
  logout: () => void;
}

const authContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthContextType["user"]>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  const logout = async () => {
    try {
      await api.post("/auth/logout", {}, { withCredentials: true });
      setAccessToken(null);
      setUser(null);
    } catch (err: unknown) {
      console.error("logout failed", err instanceof Error ? err.message : "Unknown error");
    }
  };

  const refreshAccessToken = async () => {
    try {
      const res = await api.post("/auth/refresh", {}, { withCredentials: true });
      return res.data;
    } catch (err: unknown) {
      console.error("failed to refresh", err instanceof Error ? err.message : "Unknown error");
      throw err;
    }
  };

  useEffect(() => {
    const loadAuth = async () => {
      try {
        const { accessToken: newToken, user } = await refreshAccessToken();
        setAccessToken(newToken);
        setUser(user);
        setStoredAccessToken(newToken);
      } catch (err: unknown) {
        console.error("failed to refresh", err instanceof Error ? err.message : "Unknown error");
      }
    };

    loadAuth();
  }, []);

  useEffect(() => {
    setStoredAccessToken(accessToken);
  }, [accessToken]);

  return (
    <authContext.Provider value={{ user, accessToken, setUser, setAccessToken, logout }}>
      {children}
    </authContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(authContext);
  return context;
};