import os

from app.core.pdf.extractor import extract_text_from_pdf
from app.core.pdf.preprocessing import clean_text
from app.core.pdf.chunking import chunk_text

from app.services.ai_extraction_service import (
    extract_policies_from_chunk
)

from app.core.rag.vector_store import (
    store_policy_chunk
)

UPLOAD_DIR = "uploads"


async def process_pdf(file_id: str):

    pdf_path = os.path.join(UPLOAD_DIR, file_id)

    extracted_pages = extract_text_from_pdf(pdf_path)

    final_chunks = []

    for page_data in extracted_pages:

        cleaned = clean_text(page_data["text"])

        chunks = chunk_text(cleaned)

        for index, chunk in enumerate(chunks):

            # AI Extraction
            ai_result = await extract_policies_from_chunk(chunk)

            store_policy_chunk(
                chunk_id=f"{page_data['page']}_{index}",
                text=chunk,
                metadata={
                    "page": page_data["page"]
                }
            )

            final_chunks.append({
                "page": page_data["page"],
                "chunk_id": f"{page_data['page']}_{index}",
                "text": chunk,
                "structured_data": ai_result
            })

    return {
        "total_chunks": len(final_chunks),
        "chunks": final_chunks
    }