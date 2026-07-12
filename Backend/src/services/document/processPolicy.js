import Policy from "../../models/Policy.js";

import extractText from "./extractText.js";

import cleanText from "./cleanText.js";

import chunkText from "./chunkText.js";

import indexChunks from "../vectordb/chroma.index.js";

const processPolicy = async (policyId) => {
  try {
    // Status -> PROCESSING
    await Policy.findByIdAndUpdate(
      policyId,

      {
        status: "PROCESSING",
      },
    );

    // Policy Details
    const policy = await Policy.findById(policyId);

    if (!policy) {
      throw new Error("Policy not found.");
    }

    console.log("\n====================================");
    console.log("Processing Policy:");
    console.log(policy.originalFileName);
    console.log("====================================\n");

    // Extract Text
    const extractedText = await extractText(policy.filePath);

    const cleanedText = cleanText(extractedText);

    const chunks = await chunkText(cleanedText);

    console.log(`Indexing ${chunks.length} chunks...`);

    await indexChunks(
      policy,

      chunks,
    );

    console.log(`Extracted ${extractedText.length} characters`);

    console.log("\nChunks Created:", chunks.length);

    console.log("\nFirst Chunk:\n");

    console.log(chunks[0].pageContent);

    // Status -> READY
    await Policy.findByIdAndUpdate(
      policyId,

      {
        status: "READY",
      },
    );

    console.log("\n✅ Policy Processed Successfully\n");
  } catch (error) {
    console.error(error);

    await Policy.findByIdAndUpdate(
      policyId,

      {
        status: "FAILED",
      },
    );
  }
};

export default processPolicy;
