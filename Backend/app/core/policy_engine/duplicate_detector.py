from app.core.rag.retriever import (
    retrieve_similar_chunks
)


def detect_duplicate_policies(
    policy_text,
    threshold=0.85
):

    results = retrieve_similar_chunks(
        policy_text,
        top_k=3
    )

    documents = results["documents"][0]

    distances = results["distances"][0]

    duplicates = []

    for doc, distance in zip(
        documents,
        distances
    ):

        similarity_score = 1 - distance

        if similarity_score >= threshold:

            duplicates.append({
                "matched_policy": doc,
                "similarity": similarity_score
            })

    return duplicates