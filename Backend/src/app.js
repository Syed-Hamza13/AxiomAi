import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/auth.routes.js";

import workspaceRoutes from "./routes/workspace.routes.js";

import policyRoutes from "./routes/policy.routes.js";

import chatbotRoutes from "./routes/chatbot.routes.js";

import chatRoutes from "./routes/chat.routes.js";

import embeddingRoutes from "./routes/embedding.routes.js";

import chromaRoutes from "./routes/chroma.routes.js";

import vectorRoutes from "./routes/vector.routes.js";

import searchRoutes from "./routes/search.routes.js";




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
app.use("/api/embedding", embeddingRoutes);
app.use("/api/chroma", chromaRoutes);
app.use("/api/vector", vectorRoutes);
app.use("/api/search", searchRoutes);

export default app;