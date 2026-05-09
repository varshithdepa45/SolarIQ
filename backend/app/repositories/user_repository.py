"""User data access."""
from sqlalchemy.orm import Session

from app.models.user import User


class UserRepository:
    def __init__(self, db: Session) -> None:
        self.db = db

    def get_by_clerk_id(self, clerk_id: str) -> User | None:
        return self.db.query(User).filter(User.clerk_id == clerk_id).one_or_none()

    # TODO: upsert_from_clerk(payload), list_with_filters, ...
