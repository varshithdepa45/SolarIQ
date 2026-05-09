"""Rooftop analysis endpoints — image upload + YOLO/OpenCV pipeline."""
from fastapi import APIRouter

router = APIRouter()


@router.post("/analyze", summary="Run AI rooftop analysis")
async def analyze_rooftop() -> dict[str, str]:
    """TODO — accept multipart image, push through `services.rooftop_service`."""
    return {"status": "not-implemented"}


@router.get("/{analysis_id}", summary="Fetch a previous analysis")
async def get_analysis(analysis_id: str) -> dict[str, str]:
    return {"status": "not-implemented", "analysis_id": analysis_id}
