# HelioMind Backend

FastAPI service powering rooftop AI, OCR, weather-aware recommendations, and chat.

## Layered architecture

```
app/
├── api/v1/endpoints/   ← thin HTTP layer (route → service)
├── services/           ← business logic (pure-ish, unit-testable)
├── repositories/       ← only place that talks to SQLAlchemy
├── models/             ← ORM models (table = aggregate root)
├── schemas/            ← Pydantic v2 DTOs (request/response)
├── ml/                 ← YOLOv8 + OpenCV + OCR (no FastAPI imports)
├── integrations/       ← Clerk / Cloudinary / Weather adapters
├── core/               ← config, security, logging, exceptions
├── db/                 ← Base + Session + dependencies
└── main.py             ← FastAPI app factory
```

## Local dev

```bash
python -m venv .venv && source .venv/bin/activate
pip install -e ".[dev]"

cp .env.example .env
alembic upgrade head
uvicorn app.main:app --reload
```

→ Swagger UI at http://localhost:8000/docs

## Migrations

```bash
alembic revision --autogenerate -m "add bills table"
alembic upgrade head
```

## Tests / lint

```bash
pytest
ruff check .
mypy app
```
