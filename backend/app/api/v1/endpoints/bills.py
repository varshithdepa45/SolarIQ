"""Electricity-bill OCR endpoints."""
from fastapi import APIRouter

router = APIRouter()


@router.post("/upload", summary="Upload + OCR an electricity bill")
async def upload_bill() -> dict[str, str]:
    """TODO — multipart upload → `services.ocr_service`."""
    return {"status": "not-implemented"}


@router.get("/{bill_id}", summary="Fetch parsed bill")
async def get_bill(bill_id: str) -> dict[str, str]:
    return {"status": "not-implemented", "bill_id": bill_id}
