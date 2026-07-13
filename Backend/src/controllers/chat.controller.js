import Workspace from "../models/Workspace.js";
import searchChunks from "../services/vectordb/chroma.search.js";
import { generateAnswer, optimizeQuery } from "../services/llm/chat.service.js";

export const sendMessage = async (req, res) => {
  try {
    const { slug } = req.params;
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ success: false, message: "Message is required." });
    }

    const workspace = await Workspace.findOne({ chatbotSlug: slug });
    if (!workspace) {
      return res.status(404).json({ success: false, message: "Chatbot not found." });
    }

    // Step 1: Llama 3.2 se query ko optimize karwaya
    const optimizedQueryString = await optimizeQuery(message);
    
    // Step 2: RAG Retrieval
    const searchResult = await searchChunks(workspace._id, optimizedQueryString, 5);
    const context = searchResult.documents.join("\n\n");

    // SSE Headers for Streaming
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    // Optional: Sources pehle bhej do (JSON.stringify karke event me)
    // res.write(`event: sources\ndata: ${JSON.stringify(searchResult.metadatas)}\n\n`);

    // Step 3: Stream Generate karo
    const responseStream = await generateAnswer(context, message);

    // Step 4: Stream read karke frontend ko bhejo
    for await (const chunk of responseStream) {
        if (chunk.message?.content) {
             // data: ke format me bhejte hain SSE me
             const textChunk = chunk.message.content;
             // escape newlines so JSON.stringify is safer, ya simple text bhej do
             res.write(`data: ${JSON.stringify({ text: textChunk })}\n\n`);
        }
    }

    // Stream end marker
    res.write("data: [DONE]\n\n");
    res.end();
    
  } catch (error) {
    console.error("Chat Error:", error);
    // Agar stream shuru ho gayi hai aur error aata hai, toh aise handle karte hain:
    if (!res.headersSent) {
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    } else {
        res.end();
    }
  }
};