import express from "express";

import {
    signup,
    login,
    getCurrentCompany,
    logout
} from "../controllers/auth.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/signup", signup);

router.post("/login", login);

router.get(
    "/me",
    authMiddleware,
    getCurrentCompany
);

router.post("/logout", logout);

export default router; 