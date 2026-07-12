import express from "express";

import generateEmbedding from "../services/embedding/embedding.service.js";

const router = express.Router();

router.get("/test", async (req, res) => {

    try {

        const embedding = await generateEmbedding(

            "What is casual leave policy?"

        );

        res.json({

            success: true,

            dimensions: embedding.length,

            firstValues: embedding.slice(0, 5),

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

});

export default router;