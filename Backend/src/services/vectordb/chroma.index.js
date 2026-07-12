import { getCollection } from "./chroma.client.js";
import generateEmbedding from "../embedding/embedding.service.js";

const indexChunks = async (policy, chunks) => {

    const collection = await getCollection();

    const ids = [];
    const documents = [];
    const embeddings = [];
    const metadatas = [];

    for (let i = 0; i < chunks.length; i++) {

        const text = chunks[i].pageContent;

        const embedding = await generateEmbedding(text);

        ids.push(`${policy._id}_${i}`);

        documents.push(text);

        embeddings.push(embedding);

        metadatas.push({

            workspaceId: policy.workspaceId.toString(),

            policyId: policy._id.toString(),

            fileName: policy.originalFileName,

            chunkNumber: i + 1

        });

    }

    await collection.add({

        ids,

        documents,

        embeddings,

        metadatas

    });

    console.log(`✅ Indexed ${chunks.length} chunks into Chroma`);

};

export default indexChunks;