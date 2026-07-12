import { getCollection } from "./chroma.client.js";
import generateEmbedding from "../embedding/embedding.service.js";

const searchChunks = async (workspaceId, question, topK = 5) => {

    const collection = await getCollection();

    const embedding = await generateEmbedding(question);

    const result = await collection.query({

        queryEmbeddings: [embedding],

        nResults: topK,

        where: {

            workspaceId: workspaceId.toString()

        }

    });

    return {

        documents: result.documents?.[0] || [],

        metadatas: result.metadatas?.[0] || [],

        distances: result.distances?.[0] || []

    };

};

export default searchChunks;