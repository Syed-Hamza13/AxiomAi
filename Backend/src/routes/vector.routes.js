import express from "express";
import { getCollection } from "../services/vectordb/chroma.client.js";

const router = express.Router();

router.get("/count", async (req, res) => {

    const collection = await getCollection();

    const result = await collection.get();

    res.json({

        success: true,

        vectors: result.ids.length

    });

});

export default router;