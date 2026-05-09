"""Recommendation — output of the weather-aware suggestion engine."""
import uuid

from sqlalchemy import Float, ForeignKey, Integer
from sqlalchemy.dialects.postgresql import JSONB, UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base
from app.models._mixins import TimestampMixin, UUIDPrimaryKeyMixin


class Recommendation(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "recommendations"

    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), index=True
    )
    rooftop_analysis_id: Mapped[uuid.UUID | None] = mapped_column(
        UUID(as_uuid=True), ForeignKey("rooftop_analyses.id", ondelete="SET NULL")
    )

    recommended_watts: Mapped[int | None] = mapped_column(Integer)
    estimated_cost_usd: Mapped[float | None] = mapped_column(Float)
    estimated_annual_savings_usd: Mapped[float | None] = mapped_column(Float)
    payback_period_years: Mapped[float | None] = mapped_column(Float)
    breakdown: Mapped[dict | None] = mapped_column(JSONB)
