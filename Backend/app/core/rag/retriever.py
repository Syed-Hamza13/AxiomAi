from app.core.rag.embeddings import (
    generate_embedding
)

from app.core.rag.vector_store import (
    collection
)


def retrieve_similar_chunks(
    query,
    top_k=5
):

    query_embedding = generate_embedding(query)

    results = collection.query(
        query_embeddings=[query_embedding],
        n_results=top_k
    )

    return results