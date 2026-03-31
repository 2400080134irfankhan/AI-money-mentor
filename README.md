# AI-money-mentor

AI Mentor is a smart personal finance app that helps users track money habits, assess financial health, and get AI-driven guidance for budgeting, taxes, investments, and life planning through interactive tools and chat.

## Deploy On Render

This repo has two deployable parts:

- Frontend: React + Vite (Static Site)
- Backend: FastAPI (Web Service)

### Option 1: Blueprint (recommended)

1. In Render, choose New + and click Blueprint.
2. Select this GitHub repository.
3. Render will read `render.yaml` and create both services.
4. Set secret keys for backend:
	- `OPENAI_API_KEY` and/or `GEMINI_API_KEY` or `GOOGLE_API_KEY`
5. In frontend service env vars, set:
	- `VITE_API_BASE_URL` = your backend URL, for example `https://ai-money-mentor-api.onrender.com`

### Option 2: Manual setup

Backend (Web Service):

- Root Directory: `backend`
- Build Command: `pip install -r requirements.txt`
- Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`

Frontend (Static Site):

- Root Directory: `frontend`
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`
- Env Var: `VITE_API_BASE_URL` = backend service URL

## Local Run

Backend:

```powershell
Set-Location backend
..\.venv\Scripts\python.exe -m uvicorn main:app --host 127.0.0.1 --port 8000
```

Frontend:

```powershell
Set-Location frontend
npm install
npm run dev
```
render link :- https://ai-money-mentor-web.onrender.com
