from fastapi import APIRouter
from pydantic import BaseModel

from app.services.conflict_service import (
    analyze_policy_conflicts
)

router = APIRouter()


class ConflictRequest(BaseModel):

    policy_text: str


@router.post("/")
async def detect_conflicts(
    request: ConflictRequest
):

    result = await analyze_policy_conflicts(
        request.policy_text
    )

    return result