import express from "express";

import searchChunks from "../services/vectordb/chroma.search.js";

const router = express.Router();

router.post("/test", async (req, res) => {

    try {

        const {

            workspaceId,

            question

        } = req.body;

        const result = await searchChunks(

            workspaceId,

            question

        );

        res.json({

            success: true,

            result

        });

    }

    catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

});

export default router;