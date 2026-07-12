from fastapi import APIRouter
from pydantic import BaseModel

from app.services.query_service import (
    ask_policy_question
)

router = APIRouter()


class QueryRequest(BaseModel):

    question: str


@router.post("/")
async def query_policies(
    request: QueryRequest
):

    result = await ask_policy_question(
        request.question
    )

    return result