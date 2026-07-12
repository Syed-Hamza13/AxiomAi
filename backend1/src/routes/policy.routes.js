import express from "express";

import authMiddleware from "../middleware/auth.middleware.js";
import loadWorkspace from "../middleware/loadWorkspace.middleware.js";

import upload from "../config/multer.js";

import {

    uploadPolicy,

    getPolicies

} from "../controllers/policy.controller.js";

const router = express.Router();

router.post(

    "/upload",

    authMiddleware,

    loadWorkspace,

    upload.single("policy"),

    uploadPolicy

);

router.get(

    "/",

    authMiddleware,

    loadWorkspace,

    getPolicies

);

export default router;