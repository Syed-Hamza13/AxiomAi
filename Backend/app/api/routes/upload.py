from fastapi import APIRouter, UploadFile, File

from app.services.upload_service import save_uploaded_file

router = APIRouter()

@router.post("/")
async def upload_pdf(file: UploadFile = File(...)):
    
    result = await save_uploaded_file(file)

    return result