import express from "express";

import { getChatbot } from "../controllers/chatbot.controller.js";

const router = express.Router();

router.get("/:slug", getChatbot);
 
export default router;