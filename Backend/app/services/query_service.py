from app.core.rag.retriever import (
    retrieve_similar_chunks
)

from app.core.ai.ollama_client import (
    generate_response
)

async def ask_policy_question(
    question: str
):

    results = retrieve_similar_chunks(
        question
    )
    print(results)

    retrieved_chunks = results["documents"][0]

    context = "\n\n".join(retrieved_chunks)

    prompt = f"""
You are an enterprise policy assistant.

Answer ONLY from the provided policy context.

If answer is not found,
say:
"Policy information not found."

Policy Context:
{context}

User Question:
{question}
"""

    response = generate_response(prompt)

    return {
         "answer": response,
         }