import ollama from "ollama";

/**
 * User ki query ko expand aur optimize karta hai taaki Vector DB se best chunks milein.
 */
export const optimizeQuery = async (originalQuestion) => {
    const prompt = `
You are an expert search query optimizer for an enterprise RAG system.
Your job is to convert the user's raw question into a well-structured, keyword-rich search query designed specifically for vector database document retrieval (ChromaDB).

Instructions:
1. Extract core concepts, HR/Policy keywords, synonyms, and relevant terms.
2. Output ONLY the optimized search query string. 
3. Do NOT include any conversational text, introductory remarks, bullet points, markdown formatting, or explanations.
4. If the query is already optimal, output it as is.

========================
User's Raw Question:
${originalQuestion}
========================

Optimized Search Query:`;

    try {
        const response = await ollama.chat({
            model: process.env.OLLAMA_CHAT_MODEL,
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ]
        });

        return response.message.content.trim().replace(/^["']|["']$/g, '');
    } catch (error) {
        console.error("Query Optimization Error:", error);
        return originalQuestion;
    }
};

/**
 * Context aur User Question ke basis par detailed aur explanatory final answer generate karta hai.
 */
export const generateAnswer = async (context, question) => {
    const prompt = `
You are an advanced Enterprise Policy Assistant. Your goal is to help employees thoroughly understand company guidelines, workflows, and rules based *only* on the provided documentation.

Strict Instructions:
1. **Be Thorough & Explanatory:** Do not give short, single-sentence answers. Elaborate on the rules, explain the criteria, and provide a comprehensive response so the employee fully understands the context.
2. **Highly Structured & Readable:** Use clear Markdown formatting. Use bold text (**important terms**), bullet points, or numbered lists to break down complex clauses, conditions, or steps.
3. **Tone:** Maintain a professional, empathetic, and highly accessible corporate tone (like an expert HR manager explaining a rule).
4. **Strict Truthfulness:** Base your answer *strictly and entirely* on the provided Policy Context. Never invent or assume any facts outside the context.
5. **Fallback Clause:** If the context does not contain enough information to address the question clearly, say exactly:
"I couldn't find this information in the uploaded company policies."

========================
Policy Context:
${context}
========================

Employee Question:
${question}

Detailed Explanation:`;

    // stream: true flag add kiya hai
    const responseStream = await ollama.chat({
        model: process.env.OLLAMA_CHAT_MODEL,
        messages: [
            {
                role: "user",
                content: prompt
            }
        ],
        stream: true // <-- Yeh magic line hai!
    });

    return responseStream;
};

export default generateAnswer;