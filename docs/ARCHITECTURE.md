# HelioMind AI — Architecture

> A clean, layered, modular monolith — split into a Next.js client and a FastAPI service, with computer-vision and OCR isolated behind a service interface.

---

## 1. High-level system

```
┌──────────────────────┐    HTTPS (JWT)   ┌────────────────────────────┐
│  Next.js 15 (Vercel) │ ───────────────▶ │  FastAPI (Railway)         │
│  Clerk · Tailwind    │ ◀─────────────── │  SQLAlchemy · Alembic      │
│  shadcn · Framer     │                  │  YOLOv8 · OpenCV · OCR     │
└──────────┬───────────┘                  └──────────┬─────────────────┘
           │                                         │
           │ Cloudinary (images)                     │ PostgreSQL
           ▼                                         ▼
       ┌─────────────────────────────────────────────────┐
       │           External integrations                 │
       │   Clerk · Cloudinary · Weather provider         │
       └─────────────────────────────────────────────────┘
```

- **Frontend** is presentational + a thin BFF layer (Next route handlers) when needed.
- **Backend** owns all business logic, ML, and persistence.
- **Auth** is end-to-end Clerk: the browser receives a session JWT, ships it as `Authorization: Bearer …`; the backend verifies against Clerk's JWKS.
- **Image storage** never touches our servers — uploads go to Cloudinary; we persist the resulting `secure_url`.

---

## 2. Backend layering (Clean Architecture)

```
┌─────────────────────────────────────────────────────┐
│  api/  (FastAPI routers)        ← thin, no logic    │
├─────────────────────────────────────────────────────┤
│  services/                      ← business logic    │
├─────────────────────────────────────────────────────┤
│  repositories/                  ← only SQL access   │
├─────────────────────────────────────────────────────┤
│  models/  (SQLAlchemy)          ← persistence       │
└─────────────────────────────────────────────────────┘

      ml/                integrations/        core/
   (YOLO, OpenCV,    (Clerk, Cloudinary,   (config,
    Tesseract)        weather)              logging,
                                            security)
```

### Dependency rule
Outer layers depend on inner layers, never the reverse. A service never imports from `api/`; a repository never imports from `services/`.

### Why this shape
- **Routes stay tiny**, easy to read, easy to swap.
- **Services are pure-ish**, unit-testable without a request or DB.
- **ML stays isolated** behind a function signature, so YOLO → custom model is a one-line swap.
- **Repositories absorb SQL changes** — switching from SQLAlchemy ORM to a raw query stays in one file.

---

## 3. Frontend feature grouping

App Router route groups give us URL-clean structure without leaking filesystem layout:

```
app/
├── (marketing)/   → "/"             public landing
├── (auth)/        → "/sign-in", "/sign-up"
├── (dashboard)/   → "/dashboard", "/analyze", "/bills", "/insights", "/chat"
└── api/           → BFF route handlers (only when client can't call backend directly)
```

Components are grouped **by feature**, not by type:
```
components/{ui, layout, dashboard, analysis, bills, chat, marketing, shared}/
```

### Data fetching
- **TanStack Query** for client-side reads, with the axios client at [`frontend/src/lib/api/client.ts`](../frontend/src/lib/api/client.ts).
- **Server components** call the backend directly when no interactivity is needed, using the same `api` helper.
- **Endpoint paths** centralised in [`frontend/src/lib/api/endpoints.ts`](../frontend/src/lib/api/endpoints.ts) — no string literals scattered.

---

## 4. Data model (MVP)

| Table              | Purpose                                                |
|--------------------|--------------------------------------------------------|
| `users`            | Mirror of Clerk users                                  |
| `rooftop_analyses` | One row per AI scan (image, mask payload, score)       |
| `bills`            | OCR'd electricity bills (kWh, tariff, billing period)  |
| `recommendations`  | Pay-per-watt suggestion + economics                    |

Migrations: Alembic with autogenerate. Naming convention is set on `Base.metadata` so constraints have stable names across migrations.

---

## 5. ML pipeline

```
image upload (multipart)
        │
        ▼
Cloudinary upload  ──▶ persist URL
        │
        ▼
YOLOv8 segmentation  (app.ml.yolo.detector)
        │
        ▼
OpenCV post-processing  (mask cleanup, area in m²)
        │
        ▼
ScoringService  (composite suitability score 0–100)
        │
        ▼
RecommendationService  ← weather (irradiance), bills (consumption)
        │
        ▼
RooftopAnalysis + Recommendation rows
```

OCR is a parallel pipeline: bill image → Tesseract → regex/heuristic field extraction → `Bill` row.

---

## 6. Security model

- **Auth**: Clerk JWT, verified per-request via JWKS in `app/core/security.py`.
- **CORS**: explicit origin list from `CORS_ORIGINS`.
- **Secrets**: `.env` files are gitignored; `.env.example` documents every variable.
- **Webhooks**: Clerk events verified with the Svix signature header.
- **Uploads**: client uploads to Cloudinary using an *unsigned* preset; backend signs sensitive operations.

---

## 7. Deployment topology

| Component | Host    | Notes                                          |
|-----------|---------|------------------------------------------------|
| Frontend  | Vercel  | Auto-deploy on `main` push                     |
| Backend   | Railway | Dockerfile build; pinned `requirements.txt`    |
| Postgres  | Railway | Managed plugin                                 |
| Images    | Cloudinary | Free tier; `heliomind/rooftops` folder       |

Local dev mirrors prod via `docker-compose.yml` (db + api + web).

---

## 8. Scaling levers (when MVP succeeds)

- **Background workers**: move ML inference off the request path → `app/workers/` (Celery/RQ + Redis).
- **Read replica**: split `engine` into `read_engine` / `write_engine` in `db/session.py`.
- **CDN-side image transforms**: Cloudinary already does this — push thumbnails out of the API.
- **Caching**: Redis for irradiance lookups (geo-keyed, 24 h TTL).
- **Multi-tenant**: add `org_id` to every table + Clerk Organizations.
