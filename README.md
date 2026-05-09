# HelioMind AI ☀️🧠

> AI-powered rooftop solar intelligence platform — analyse rooftops, score solar suitability, parse electricity bills, and recommend pay-per-watt installations from a single dashboard.

[![Frontend CI](https://github.com/varshithdepa45/SolarIQ/actions/workflows/frontend-ci.yml/badge.svg)](https://github.com/varshithdepa45/SolarIQ/actions/workflows/frontend-ci.yml)
[![Backend CI](https://github.com/varshithdepa45/SolarIQ/actions/workflows/backend-ci.yml/badge.svg)](https://github.com/varshithdepa45/SolarIQ/actions/workflows/backend-ci.yml)

---

## ✨ Features (MVP scope)

| Module | Description |
|---|---|
| 🛰️ **AI Rooftop Analysis** | YOLOv8 + OpenCV detect roof segments, obstructions, and usable area |
| 📊 **Solar Suitability Scoring** | Composite score from area, tilt, shading, and irradiance |
| 🧾 **Electricity Bill OCR** | Extract usage / tariff / billing cycle from uploaded bills |
| 🌦️ **Weather-Aware Recommendations** | Localised irradiance & seasonal yield projections |
| ⚡ **Pay-per-Watt Model** | Transparent cost breakdown by installed wattage |
| 📈 **Futuristic Dashboard** | Animated insights, savings, ROI, carbon offset |
| 🤖 **AI Assistant** | Conversational guide for solar planning |

## 🏗️ Tech Stack

**Frontend** — Next.js 15 (App Router) · Tailwind CSS · shadcn/ui · Framer Motion · Clerk
**Backend** — FastAPI · SQLAlchemy 2 · Alembic · PostgreSQL · Pydantic v2
**AI/ML** — YOLOv8 · OpenCV · Tesseract / PaddleOCR
**Infra** — Cloudinary (images) · Docker · Vercel (FE) · Railway (BE)

## 📁 Repository Layout

```
SolarIQ/
├── frontend/      # Next.js 15 app (Vercel deploy target)
├── backend/       # FastAPI service (Railway deploy target)
├── docs/          # Architecture, API, setup guides
├── .github/       # CI workflows + PR templates
└── docker-compose.yml
```

See [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) for the full layered design.

## 🚀 Quick Start

```bash
# 1. Clone
git clone https://github.com/varshithdepa45/SolarIQ.git
cd SolarIQ

# 2. Copy env templates
cp frontend/.env.example frontend/.env.local
cp backend/.env.example  backend/.env

# 3. Boot the full stack (Postgres + API + Web)
docker compose up --build
```

- Frontend → http://localhost:3000
- Backend  → http://localhost:8000/docs (Swagger)
- Postgres → localhost:5432

For non-Docker development, see [`docs/SETUP.md`](./docs/SETUP.md).

## 🔐 Required Accounts

You'll need free-tier accounts for:
- [Clerk](https://clerk.com) — auth
- [Cloudinary](https://cloudinary.com) — image storage
- [OpenWeatherMap](https://openweathermap.org/api) (or NASA POWER) — irradiance
- [Vercel](https://vercel.com) + [Railway](https://railway.app) — deployment

## 📜 License

MIT — see [`LICENSE`](./LICENSE).
