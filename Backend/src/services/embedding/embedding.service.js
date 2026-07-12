import ollama from "ollama";

export const generateEmbedding = async (text) => {

    const response = await ollama.embed({

        model: process.env.OLLAMA_EMBED_MODEL,

        input: text,

    });

    return response.embeddings[0];

};

export default generateEmbedding;