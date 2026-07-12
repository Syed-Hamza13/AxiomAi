import ollama from "ollama";

export const generateAnswer = async (context, question) => {

    const prompt = `
You are an Enterprise Policy Assistant.

Instructions:

- Answer ONLY using the provided policy context.
- Never invent information.
- If the answer does not exist in the policy say:
"I couldn't find this information in the uploaded company policies."

========================

Policy Context:

${context}

========================

Employee Question:

${question}
`;

    const response = await ollama.chat({

        model: process.env.OLLAMA_CHAT_MODEL,

        messages: [

            {
                role: "user",
                content: prompt
            }

        ]

    });

    return response.message.content;

};

export default generateAnswer;