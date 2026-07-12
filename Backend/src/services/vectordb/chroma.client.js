import { ChromaClient } from "chromadb";

const client = new ChromaClient({

    path: process.env.CHROMA_URL,

});

let collection = null;

export const getCollection = async () => {

    if (collection) {

        return collection;

    }

    collection = await client.getOrCreateCollection({

        name: process.env.CHROMA_COLLECTION,

    });

    return collection;

};

export default client;