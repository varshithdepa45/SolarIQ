"""Aggregate router for /api/v1.

Add a new endpoint module → import + include here. Keep this file mechanical.
"""
from fastapi import APIRouter

from app.api.v1.endpoints import (
    analytics,
    bills,
    chat,
    health,
    rooftop,
    weather,
    webhooks,
)

api_router = APIRouter()

api_router.include_router(health.router,    prefix="/health",    tags=["health"])
api_router.include_router(rooftop.router,   prefix="/rooftop",   tags=["rooftop"])
api_router.include_router(bills.router,     prefix="/bills",     tags=["bills"])
api_router.include_router(weather.router,   prefix="/weather",   tags=["weather"])
api_router.include_router(analytics.router, prefix="/analytics", tags=["analytics"])
api_router.include_router(chat.router,      prefix="/chat",      tags=["chat"])
api_router.include_router(webhooks.router,  prefix="/webhooks",  tags=["webhooks"])
