import chromadb
from app.core.rag.embeddings import (
    generate_embedding
)

client = chromadb.PersistentClient(
    path="vector_db"
)

collection = client.get_or_create_collection(
    name="policies"
)

def store_policy_chunk(
    chunk_id,
    text,
    metadata
):

    print("ADDING TO CHROMADB")
    print(chunk_id)

    embedding = generate_embedding(text)

    collection.add(
        ids=[chunk_id],
        documents=[text],
        embeddings=[embedding],
        metadatas=[metadata]
    )

    print("SUCCESSFULLY STORED")