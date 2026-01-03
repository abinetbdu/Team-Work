from fastapi import APIRouter
from app.api.v1.endpoints import auth, monitors, results

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["authentication"])
api_router.include_router(monitors.router, prefix="/monitors", tags=["monitoring"])
api_router.include_router(results.router, prefix="/results", tags=["results"])