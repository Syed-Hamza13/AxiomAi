import { createContext, useContext, useEffect, useState } from "react";

import {
  getCurrentCompany,
  login as loginService,
  logout as logoutService,
  signup as signupService,
} from "../services/auth.service";

import { getWorkspace } from "../services/workspace.service";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [company, setCompany] = useState(null);

  const [loading, setLoading] = useState(true);

  const [workspace, setWorkspace] = useState(null);

  // Check Authentication
  const checkAuth = async () => {
    try {
      const response = await getCurrentCompany();

      setCompany(response.company);

      await loadWorkspace();
    } catch (error) {
      console.error("Authentication Check Failed:", error);

      setCompany(null);

      setWorkspace(null);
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

    await loadWorkspace();

    return response;
  };

  // Logout
  const logout = async () => {
    await logoutService();

    setCompany(null);
    setWorkspace(null);
  };

  // load workspace
  const loadWorkspace = async () => {
    try {
      const response = await getWorkspace();

      setWorkspace(response.workspace);
    } catch {
      setWorkspace(null);
    }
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
        workspace,
        loadWorkspace,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
