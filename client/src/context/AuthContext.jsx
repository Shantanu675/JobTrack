
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  loginUser,
  registerUser,
  getCurrentUser,
} from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const restoreSession = async () => {
      const token = localStorage.getItem("jobtrack_token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await getCurrentUser();
        setUser(response.user);
      } catch {
        localStorage.removeItem("jobtrack_token");
        localStorage.removeItem("jobtrack_user");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  const login = async (credentials) => {
    const response = await loginUser(credentials);

    localStorage.setItem("jobtrack_token", response.token);
    localStorage.setItem("jobtrack_user", JSON.stringify(response.user));

    setUser(response.user);
    return response;
  };

  const register = async (userData) => {
    const response = await registerUser(userData);

    localStorage.setItem("jobtrack_token", response.token);
    localStorage.setItem("jobtrack_user", JSON.stringify(response.user));

    setUser(response.user);
    return response;
  };

  const logout = () => {
    localStorage.removeItem("jobtrack_token");
    localStorage.removeItem("jobtrack_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
};
