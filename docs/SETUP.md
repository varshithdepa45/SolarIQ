# Setup Guide

End-to-end setup for HelioMind AI — local dev, third-party accounts, and production deploys.

---

## 0. Prerequisites

| Tool           | Version  | Why                              |
|----------------|----------|----------------------------------|
| Node.js        | ≥ 20     | Next.js 15 build                 |
| pnpm           | ≥ 9      | Frontend package manager         |
| Python         | ≥ 3.11   | FastAPI backend                  |
| PostgreSQL     | ≥ 14     | (or use the Docker service)      |
| Docker Desktop | latest   | One-command full-stack dev       |
| Tesseract OCR  | ≥ 5      | Bill OCR (skipped if Docker-only)|
| Git            | ≥ 2.40   | Version control                  |

---

## 1. Clone & install

```bash
git clone https://github.com/varshithdepa45/SolarIQ.git
cd SolarIQ
```

### Frontend
```bash
cd frontend
pnpm install
cp .env.example .env.local
```

### Backend
```bash
cd ../backend
python -m venv .venv && source .venv/bin/activate
pip install -e ".[dev]"
cp .env.example .env
```

---

## 2. Third-party account setup

### 🔐 Clerk (auth)
1. Sign up → https://clerk.com
2. Create an application (name: *HelioMind AI*).
3. Copy **Publishable key** + **Secret key**.
   - Frontend `.env.local` → `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`
   - Backend `.env` → `CLERK_SECRET_KEY`, `CLERK_PUBLISHABLE_KEY`
4. In Clerk → **API Keys → Show JWT issuer**. Copy the issuer URL.
   - Backend `.env` → `CLERK_JWT_ISSUER`
   - Backend `.env` → `CLERK_JWKS_URL` = `<issuer>/.well-known/jwks.json`
5. (Optional) Create a webhook → URL `https://<your-api>/api/v1/webhooks/clerk`, copy the signing secret → `CLERK_WEBHOOK_SECRET`.

### ☁️ Cloudinary (image storage)
1. Sign up → https://cloudinary.com
2. Dashboard → copy **Cloud name**, **API Key**, **API Secret**.
3. Create an unsigned upload preset named `heliomind_unsigned` (folder: `heliomind/rooftops`).
4. Fill backend `.env` (`CLOUDINARY_*`) and frontend `.env.local` (`NEXT_PUBLIC_CLOUDINARY_*`).

### 🌦️ Weather provider
- **OpenWeatherMap** — sign up → copy API key → `OPENWEATHER_API_KEY`.
- Or use **NASA POWER** / **Open-Meteo** (no key) — set `WEATHER_PROVIDER` accordingly.

### 🧠 ML weights
Drop a YOLOv8 weights file at `backend/ml_weights/rooftop-yolov8n.pt`.
For bootstrapping, you can use the stock `yolov8n-seg.pt` from Ultralytics:
```bash
cd backend
python -c "from ultralytics import YOLO; YOLO('yolov8n-seg.pt')"
mv ~/.cache/Ultralytics/yolov8n-seg.pt ml_weights/rooftop-yolov8n.pt
```

---

## 3. Database

### Option A — Docker (recommended)
```bash
docker compose up db -d
```

### Option B — local Postgres
```bash
createdb heliomind
# update DATABASE_URL in backend/.env to match your local creds
```

### Apply migrations
```bash
cd backend
alembic upgrade head
```

---

## 4. Run the stack

### One-shot via Docker
```bash
docker compose up --build
```
- Web → http://localhost:3000
- API → http://localhost:8000/docs

### Or run each piece separately

**Backend**
```bash
cd backend
source .venv/bin/activate
uvicorn app.main:app --reload --port 8000
```

**Frontend**
```bash
cd frontend
pnpm dev
```

---

## 5. Verify

- Visit http://localhost:8000/api/v1/health → `{"status": "ok"}`
- Visit http://localhost:8000/docs → Swagger UI
- Visit http://localhost:3000 → marketing page
- Click **Get started** → Clerk sign-up should work
- After sign-in → redirected to `/dashboard`

---

## 6. Production deploy

### Frontend → Vercel
1. Import the repo on https://vercel.com.
2. Set **Root Directory** to `frontend`.
3. Add every variable from `frontend/.env.example` in the Vercel dashboard.
4. Deploy. Vercel auto-redeploys on `main` push.

### Backend → Railway
1. New project → Deploy from GitHub repo.
2. Set **Root Directory** to `backend` (or use `Dockerfile` build).
3. Add the Railway **PostgreSQL plugin**, copy the `DATABASE_URL` it provides.
4. Add every variable from `backend/.env.example`.
5. Run `alembic upgrade head` once via Railway's run command (or add a deploy hook).

### Custom domain
- Vercel → add the domain on the frontend project.
- Railway → expose the API at `api.your-domain.com`.
- Update CORS in backend `.env`: `CORS_ORIGINS=https://your-domain.com,https://api.your-domain.com`.
- Update Clerk: add the production frontend URL under **Domains**.
