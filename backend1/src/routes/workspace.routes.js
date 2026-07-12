import express from "express";

import authMiddleware from "../middleware/auth.middleware.js";

import {
    setupWorkspace,
    getWorkspace,
    updateWorkspace,
} from "../controllers/workspace.controller.js";

const router = express.Router();

router.post("/setup", authMiddleware, setupWorkspace);
 
router.get("/", authMiddleware, getWorkspace);

router.put("/", authMiddleware, updateWorkspace);

export default router;