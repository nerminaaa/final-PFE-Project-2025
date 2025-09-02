from fastapi import APIRouter
from app.api.endpoints.recommendations import router as recommendations_router
from app.api.endpoints.admin import router as admin_router

router = APIRouter()

router.include_router(recommendations_router, prefix="/recommendations", tags=["recommendations"])
router.include_router(admin_router, prefix="/admin", tags=["admin"])