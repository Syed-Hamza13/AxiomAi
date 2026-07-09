import { BrowserRouter, Routes, Route } from "react-router-dom";
import api from "./api/axios";
import { useEffect } from "react";



import ChatPage from "./pages/chatbot/ChatPage";

import Home from "./pages/home/Home";

import LoginPage from "./pages/auth/LoginPage";
import SignupPage from "./pages/auth/SignupPage";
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

        <Route path="/login" element={<LoginPage />} />

        <Route path="/signup" element={<SignupPage />} />

        <Route path="/chat" element={<ChatPage />} />

        <Route path="/dashboard" element={<DashboardPage />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App; 