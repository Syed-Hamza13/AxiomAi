import { BrowserRouter, Routes, Route } from "react-router-dom";
import api from "./api/axios";
import { useEffect } from "react";

import ProtectedRoute from "@/components/protected-route/ProtectedRoute";
import PublicRoute from "@/components/protected-route/PublicRoute";
import WorkspaceRoute from "@/components/protected-route/WorkspaceRoute";

import ChatPage from "./pages/chatbot/ChatPage";

import Home from "./pages/home/Home";

import LoginPage from "./pages/auth/LoginPage";
import SignupPage from "./pages/auth/SignupPage";

import OnboardingPage from "./pages/onboarding/OnboardingPage";

import DashboardPage from "./pages/dashboard/DashboardPage";

function App() {
  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await api.get("/health");

        console.log(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    checkBackend();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          }
        />

        <Route
          path="/signup"
          element={
            <PublicRoute>
              <SignupPage />
            </PublicRoute>
          }
        />

        <Route path="/chat/:slug" element={<ChatPage />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <WorkspaceRoute>
                <DashboardPage />
              </WorkspaceRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/onboarding"
          element={
            <ProtectedRoute>
              <OnboardingPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
