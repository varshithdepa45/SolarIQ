"""SQLAlchemy ORM models.

Import every model here so Alembic's autogenerate can see them.
"""
from app.models.user import User  # noqa: F401
from app.models.rooftop_analysis import RooftopAnalysis  # noqa: F401
from app.models.bill import Bill  # noqa: F401
from app.models.recommendation import Recommendation  # noqa: F401
