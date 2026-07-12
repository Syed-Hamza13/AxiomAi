import Workspace from "../models/Workspace.js";

import searchChunks from "../services/vectordb/chroma.search.js";
// generateAnswer ke sath optimizeQuery ko bhi import kar liya
import { generateAnswer, optimizeQuery } from "../services/llm/chat.service.js";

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

    // Step 1: Pehle Llama 3.2 se query ko expand aur optimize karwaya
    const optimizedQueryString = await optimizeQuery(message);
    
    // Optional Debugging console logs, minor project me debug karne ke kaam aayega
    console.log(`[RAG Pipeline] Original: "${message}" -> Optimized: "${optimizedQueryString}"`);

    // Step 2: Optimized query ka use karke relevant chunks retrieve kiye
    const searchResult = await searchChunks(
      workspace._id,
      optimizedQueryString, // <-- Ab original message ki jagah optimized string ja rahi hai
      5
    );

    const context = searchResult.documents.join("\n\n");

    // Step 3: Final Answer generation me original query pass karenge taaki context correct rahe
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