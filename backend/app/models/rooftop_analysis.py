"""RooftopAnalysis — one row per AI rooftop scan."""
import uuid

from sqlalchemy import Float, ForeignKey, String
from sqlalchemy.dialects.postgresql import JSONB, UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base
from app.models._mixins import TimestampMixin, UUIDPrimaryKeyMixin


class RooftopAnalysis(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "rooftop_analyses"

    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), index=True
    )
    image_url: Mapped[str] = mapped_column(String(512), nullable=False)
    cloudinary_public_id: Mapped[str | None] = mapped_column(String(255))

    usable_area_m2: Mapped[float | None] = mapped_column(Float)
    suitability_score: Mapped[float | None] = mapped_column(Float)  # 0–100
    detection_payload: Mapped[dict | None] = mapped_column(JSONB)   # raw YOLO output
