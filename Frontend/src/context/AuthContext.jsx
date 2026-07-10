import { createContext, useContext, useEffect, useState } from "react";

import {
  getCurrentCompany,
  login as loginService,
  logout as logoutService,
  signup as signupService,
} from "../services/auth.service";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [company, setCompany] = useState(null);

  const [loading, setLoading] = useState(true);

  // Check Authentication
  const checkAuth = async () => {
    try {
      const response = await getCurrentCompany();

      setCompany(response.company);
    } catch (error) {
      console.error("Authentication Check Failed:", error);

      setCompany(null);
    } finally {
      setLoading(false);
    }
  };

  // Signup
  const signup = async (data) => {
    return await signupService(data);
  };

  // Login
  const login = async (data) => {
    const response = await loginService(data);

    setCompany(response.company);

    return response;
  };

  // Logout
  const logout = async () => {
    await logoutService();

    setCompany(null);
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        company,
        loading,
        signup,
        login,
        logout,
        checkAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
