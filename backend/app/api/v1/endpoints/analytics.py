"""Aggregate analytics powering the dashboard charts."""
from fastapi import APIRouter

router = APIRouter()


@router.get("/summary", summary="Dashboard summary metrics")
async def summary() -> dict[str, str]:
    return {"status": "not-implemented"}


@router.get("/savings", summary="Projected savings + ROI")
async def savings() -> dict[str, str]:
    return {"status": "not-implemented"}
