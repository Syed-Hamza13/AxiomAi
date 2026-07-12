import Workspace from "../models/Workspace.js";

import searchChunks from "../services/vectordb/chroma.search.js";
import generateAnswer from "../services/llm/chat.service.js";

export const sendMessage = async (req, res) => {
  try {
    const { slug } = req.params;

    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Message is required.",
      });
    }

    const workspace = await Workspace.findOne({
      chatbotSlug: slug,
    });

    if (!workspace) {
      return res.status(404).json({
        success: false,
        message: "Chatbot not found.",
      });
    }

    // Retrieve relevant chunks
    const searchResult = await searchChunks(
      workspace._id,
      message,
      5
    );

    const context = searchResult.documents.join("\n\n");

    // Generate AI answer
    const answer = await generateAnswer(
      context,
      message
    );

    return res.status(200).json({
      success: true,
      answer,
      sources: searchResult.metadatas,
    }); 
  } catch (error) {
    console.error("Chat Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};