# filepath: /cv-recommendation-backend/cv-recommendation-backend/app/api/__init__.py
from fastapi import APIRouter

router = APIRouter()

from .endpoints import recommendations

router.include_router(recommendations.router, prefix="/recommendations", tags=["recommendations"])