"""Bill — OCR-extracted electricity bill record."""
import uuid

from sqlalchemy import Float, ForeignKey, String
from sqlalchemy.dialects.postgresql import JSONB, UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base
from app.models._mixins import TimestampMixin, UUIDPrimaryKeyMixin


class Bill(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "bills"

    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), index=True
    )
    image_url: Mapped[str] = mapped_column(String(512), nullable=False)

    monthly_kwh: Mapped[float | None] = mapped_column(Float)
    tariff_rate: Mapped[float | None] = mapped_column(Float)
    billing_period: Mapped[str | None] = mapped_column(String(64))
    raw_extraction: Mapped[dict | None] = mapped_column(JSONB)  # full OCR payload
