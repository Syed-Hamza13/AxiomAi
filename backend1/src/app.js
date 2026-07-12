import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/auth.routes.js";

import workspaceRoutes from "./routes/workspace.routes.js";

import policyRoutes from "./routes/policy.routes.js";

import chatbotRoutes from "./routes/chatbot.routes.js";

import chatRoutes from "./routes/chat.routes.js";



const app = express();

app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true,
    })
);

app.use(express.json());
app.use(cookieParser());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend Connected Successfully 🚀",
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/workspace", workspaceRoutes);
app.use("/api/policies", policyRoutes);
app.use("/api/chatbot", chatbotRoutes);
app.use("/api/chat", chatRoutes);

export default app;