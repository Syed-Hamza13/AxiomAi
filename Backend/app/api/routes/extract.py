from fastapi import APIRouter

from app.services.extraction_service import process_pdf

router = APIRouter()


@router.get("/{file_id}")
async def extract_pdf(file_id: str):

    result = await process_pdf(file_id)

    return result