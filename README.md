# Mise — Your AI Kitchen Companion

A starter monorepo with a Next.js (JavaScript) frontend and FastAPI + Gemini backend.

## Requirements
- Node.js 20.9+
- Python 3.10+
- A Gemini API key from Google AI Studio

## 1. Run the backend

```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# macOS/Linux:
# source .venv/bin/activate
pip install -r requirements.txt
copy .env.example .env
```

Open `backend/.env` and add your key:
```env
GEMINI_API_KEY=your_key_here
GEMINI_MODEL=gemini-2.5-flash
FRONTEND_ORIGIN=http://localhost:3000
```

Then start the API:
```bash
uvicorn app.main:app --reload --port 8000
```
API docs: http://localhost:8000/docs

## 2. Run the frontend

In a second terminal:
```bash
cd frontend
npm install
copy .env.local.example .env.local
npm run dev
```
Open http://localhost:3000.

For macOS/Linux, use `cp .env.example .env` and `cp .env.local.example .env.local` instead of `copy`.

## Security
- Never put the Gemini key in `frontend/`, `NEXT_PUBLIC_*`, GitHub, or a chat.
- Keep it only in `backend/.env` locally and in Render's backend environment settings when deployed.
- `.env` files are excluded by `.gitignore`.

## Current starter scope
- Mise landing/dashboard UI
- Ingredient-based recipe suggestion prompt
- FastAPI `/api/chef/chat` endpoint connected to Gemini
- Health check endpoint

Next milestones: recipe cards and structured output, cooking mode with timers, saved pantry/inventory, Supabase authentication and persistence.
