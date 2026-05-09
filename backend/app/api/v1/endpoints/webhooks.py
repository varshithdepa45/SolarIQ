"""Inbound webhooks (Clerk user lifecycle, Cloudinary moderation, etc.)."""
from fastapi import APIRouter, Request

router = APIRouter()


@router.post("/clerk", summary="Clerk user lifecycle webhook")
async def clerk_webhook(request: Request) -> dict[str, str]:
    """TODO — verify Svix signature, sync user record."""
    return {"status": "not-implemented"}
