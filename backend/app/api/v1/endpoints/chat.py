"""AI assistant chatbot — streamed responses, session-scoped."""
from fastapi import APIRouter

router = APIRouter()


@router.post("/message", summary="Send a chat message")
async def chat_message() -> dict[str, str]:
    """TODO — call `services.chat_service`, stream tokens via SSE."""
    return {"status": "not-implemented"}
