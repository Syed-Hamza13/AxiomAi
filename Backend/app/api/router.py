from fastapi import APIRouter

from app.api.routes.upload import router as upload_router
from app.api.routes.health import router as health_router
from app.api.routes.extract import router as extract_router
from app.api.routes.query import (
    router as query_router
)
from app.api.routes.conflicts import (
    router as conflict_router
)

api_router = APIRouter()

api_router.include_router(
    upload_router,
    prefix="/upload",
    tags=["Upload"]
)

api_router.include_router(
    health_router,
    prefix="/health",
    tags=["Health"]
)

api_router.include_router(
    extract_router,
    prefix="/extract",
    tags=["Extraction"]
)

api_router.include_router(
    query_router,
    prefix="/query",
    tags=["Query"]
)

api_router.include_router(
    conflict_router,
    prefix="/conflicts",
    tags=["Conflicts"]
)