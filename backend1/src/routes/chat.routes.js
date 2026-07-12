import express from "express";

import { sendMessage } from "../controllers/chat.controller.js";

const router = express.Router();

router.post("/:slug", sendMessage);

export default router;