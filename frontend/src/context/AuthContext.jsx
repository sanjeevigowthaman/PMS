import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

// ✅ Helper: decode JWT safely
const decodeToken = (token) => {
  if (!token || typeof token !== "string") return null;

  const parts = token.split(".");
  if (parts.length !== 3) return null;

  try {
    const base64Payload = parts[1];
    const json = atob(base64Payload);
    return JSON.parse(json);
  } catch (error) {
    return null;
  }
};

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Load user from localStorage on app start
  useEffect(() => {
    const token = localStorage.getItem("token");
    console.log('[DEBUG] AuthContext init token:', token);

    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    const decoded = decodeToken(token);
    console.log('[DEBUG] AuthContext decoded token:', decoded);

    if (!decoded || !decoded.id) {
      // invalid token → clear
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setUser(null);
    } else {
      const storedUser = localStorage.getItem("user");

      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        // fallback from token
        setUser({
          id: decoded.id,
          email: decoded.email,
          role_name: decoded.role_name
        });
      }
    }

    setLoading(false);
  }, []);

  // ✅ Login function
  const login = (userData, token) => {
    if (!token) return;

    localStorage.setItem("token", token);

    const decoded = decodeToken(token);

    const enrichedUser = {
      ...userData,
      id: decoded?.id || userData?.id,
      email: decoded?.email || userData?.email,
      role_name: decoded?.role_name || userData?.role_name || "Team Member"
    };

    localStorage.setItem("user", JSON.stringify(enrichedUser));
    setUser(enrichedUser);
  };

  // ✅ Logout function
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  useEffect(() => {
    const checkToken = () => {
      const token = localStorage.getItem("token");
      if (!token) {
        logout();
        return;
      }

      const decoded = decodeToken(token);
      if (!decoded || !decoded.id) {
        logout();
      }
    };

    checkToken();
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

// ✅ Custom hook
export const useAuth = () => useContext(AuthContext);