import express from "express";

import { getCollection } from "../services/vectordb/chroma.client.js";

const router = express.Router();

router.get("/test", async (req, res) => {

    try {

        const collection = await getCollection();

        res.json({

            success: true,

            name: collection.name

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

});

export default router;