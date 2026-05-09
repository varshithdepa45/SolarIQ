# API Reference (v1)

Base URL — `https://<your-api>/api/v1` (locally `http://localhost:8000/api/v1`).
Auth — `Authorization: Bearer <clerk-session-jwt>` on every protected route.

> Live OpenAPI / Swagger UI is the source of truth: `/docs` and `/openapi.json`.
> This document is a hand-curated quick reference for the MVP surface.

---

## Health

| Method | Path                | Auth | Description           |
|--------|---------------------|------|-----------------------|
| GET    | `/health`           | —    | Liveness probe        |
| GET    | `/health/ready`     | —    | Readiness (DB ping)   |

---

## Rooftop analysis

| Method | Path                       | Auth | Description                        |
|--------|----------------------------|------|------------------------------------|
| POST   | `/rooftop/analyze`         | ✅   | Upload image, run YOLO + scoring   |
| GET    | `/rooftop/{analysis_id}`   | ✅   | Fetch a previous analysis          |

**`POST /rooftop/analyze`** — multipart, field `image` (jpg/png ≤ 10 MB).
Response (planned):
```json
{
  "id": "uuid",
  "image_url": "https://res.cloudinary.com/...",
  "usable_area_m2": 42.7,
  "suitability_score": 81.5,
  "detection_payload": { "...": "raw YOLO output" }
}
```

---

## Bills

| Method | Path                  | Auth | Description                          |
|--------|-----------------------|------|--------------------------------------|
| POST   | `/bills/upload`       | ✅   | Upload + OCR an electricity bill     |
| GET    | `/bills/{bill_id}`    | ✅   | Fetch parsed bill                    |

---

## Weather

| Method | Path                                | Auth | Description                |
|--------|-------------------------------------|------|----------------------------|
| GET    | `/weather/irradiance?lat=&lon=`     | ✅   | Solar irradiance lookup    |

---

## Analytics

| Method | Path                  | Auth | Description                       |
|--------|-----------------------|------|-----------------------------------|
| GET    | `/analytics/summary`  | ✅   | Dashboard headline metrics        |
| GET    | `/analytics/savings`  | ✅   | Projected savings + ROI breakdown |

---

## Chat

| Method | Path             | Auth | Description                    |
|--------|------------------|------|--------------------------------|
| POST   | `/chat/message`  | ✅   | Send a message; SSE response   |

---

## Webhooks

| Method | Path                  | Auth         | Description                         |
|--------|-----------------------|--------------|-------------------------------------|
| POST   | `/webhooks/clerk`     | Svix sig.    | Clerk user lifecycle events         |

---

## Error format

All errors follow:
```json
{ "detail": "Human-readable message", "code": "MACHINE_CODE" }
```

Common codes: `unauthorized`, `not_found`, `validation_failed`, `integration_error`, `ml_pipeline_error`.
