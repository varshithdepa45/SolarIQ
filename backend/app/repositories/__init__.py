"""Repository layer — the only code allowed to talk to SQLAlchemy directly.

Services depend on repositories, never on Session, so business logic stays
DB-agnostic and unit-testable.
"""
