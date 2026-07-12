import os
from uuid import uuid4

from fastapi import UploadFile

from app.services.extraction_service import (
    process_pdf
)

UPLOAD_DIR = "uploads"


async def save_uploaded_file(file: UploadFile):

    os.makedirs(UPLOAD_DIR, exist_ok=True)

    file_id = f"{uuid4()}_{file.filename}"

    file_path = os.path.join(
        UPLOAD_DIR,
        file_id
    )

    with open(file_path, "wb") as buffer:

        content = await file.read()

        buffer.write(content)

    # PROCESS AFTER SAVE
    await process_pdf(file_id)

    return {
        "message": "File uploaded and processed successfully",
        "file_id": file_id,
        "file_path": file_path
    }